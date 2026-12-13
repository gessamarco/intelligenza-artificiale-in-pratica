import {DatabaseSync} from 'node:sqlite';
import {mkdir,readdir,readFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';

export async function openCourseDatabase(file) {
  if(file!==':memory:') await mkdir(dirname(file),{recursive:true,mode:0o700});
  const sqlite=new DatabaseSync(file);
  sqlite.exec('PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
  sqlite.exec('CREATE TABLE IF NOT EXISTS _course_migrations(name TEXT PRIMARY KEY);');
  for(const name of (await readdir('drizzle')).filter(name=>name.endsWith('.sql')).sort()) {
    if(sqlite.prepare('SELECT name FROM _course_migrations WHERE name=?').get(name)) continue;
    const script=await readFile(join('drizzle',name),'utf8');
    sqlite.exec('BEGIN IMMEDIATE');
    try {
      if(!sqlite.prepare('SELECT name FROM _course_migrations WHERE name=?').get(name)) {
        sqlite.exec(script);
        sqlite.prepare('INSERT INTO _course_migrations(name) VALUES(?)').run(name);
      }
      sqlite.exec('COMMIT');
    } catch (error) {
      sqlite.exec('ROLLBACK');
      throw error;
    }
  }
  function statement(sql, values) {
    const prepare=()=>sqlite.prepare(sql);
    return {
      bind:(...values)=>statement(sql,values),
      first:()=>prepare().get(...values)??null,
      all:()=>({results:prepare().all(...values)}),
      run:()=>prepare().run(...values),
      batchExec:()=>{
        const prepared=prepare();
        return /^(SELECT|WITH)\b/i.test(sql.trim())?{results:prepared.all(...values)}:prepared.run(...values);
      },
    };
  }
  const DB={
    prepare: sql=>statement(sql,[]),
    batch(commands) {
      sqlite.exec('BEGIN IMMEDIATE');
      try {
        const results=commands.map(command=>command.batchExec());
        sqlite.exec('COMMIT');
        return results;
      } catch(error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };
  return {DB,close:()=>sqlite.close()};
}
