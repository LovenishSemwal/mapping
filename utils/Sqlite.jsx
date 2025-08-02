// sqlite.js
import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

export const getDB = async () => {
  return SQLite.openDatabase({ name: 'SurveyDB.db', location: 'default' });
};


// ---------------------
// LOGIN SCREEN DATABASE
// ---------------------

export const createLoginTable = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_login (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mobile TEXT,
      isSynced INTEGER DEFAULT 0
    );
  `);
};

export const insertLogin = async (db, mobile) => {
  await db.executeSql(
    `INSERT INTO tbl_login (mobile, isSynced) VALUES (?, 0);`,
    [mobile]
  );
};

export const getUnsyncedLogins = async (db) => {
  const [result] = await db.executeSql(`SELECT * FROM tbl_login WHERE isSynced = 0;`);
  const data = [];
  for (let i = 0; i < result.rows.length; i++) {
    data.push(result.rows.item(i));
  }
  return data;
};

export const markLoginAsSynced = async (db, id) => {
  await db.executeSql(`UPDATE tbl_login SET isSynced = 1 WHERE id = ?;`, [id]);
};

// ---------------------
// DASHBOARD SCREEN DATABASE
// ---------------------

export const createDashboardTables = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT
    );
  `);
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_villages (
      id TEXT PRIMARY KEY,
      location TEXT,
      village_Name TEXT
    );
  `);
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_counts (
      tableName TEXT PRIMARY KEY,
      count INTEGER,
      location TEXT,
      villageId TEXT
    );
  `);
};

export const insertLocations = async (db, locations) => {
  await db.executeSql(`DELETE FROM tbl_locations;`);
  for (let name of locations) {
    await db.executeSql(`INSERT INTO tbl_locations (name) VALUES (?)`, [name]);
  }
};

export const insertVillages = async (db, location, villages) => {
  await db.executeSql(`DELETE FROM tbl_villages WHERE location = ?;`, [location]);
  for (let v of villages) {
    // await db.executeSql(
    //   `INSERT OR REPLACE INTO tbl_villages (id, location, village_Name) VALUES (?, ?, ?);`,
    //   [v.loC_ID, location, v.village_Name]
    // );
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_villages (id, location, village_Name) VALUES (?, ?, ?);`,
      [v.loC_ID, location.trim().toLowerCase(), v.village_Name]
    );
  }
};


export const insertTableCounts = async (db, location, villageId, counts) => {
  for (let [tableName, count] of Object.entries(counts)) {
    // await db.executeSql(
    //   `INSERT OR REPLACE INTO tbl_counts (tableName, count, location, villageId) VALUES (?, ?, ?, ?);`,
    //   [tableName, count, location, villageId]
    // );
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_counts (tableName, count, location, villageId) VALUES (?, ?, ?, ?);`,
      [tableName, count, location.trim().toLowerCase(), villageId]
    );
  }
};


export const getLocationsFromDB = async (db) => {
  const [results] = await db.executeSql(`SELECT name FROM tbl_locations;`);
  return results.rows.raw().map((r) => r.name);
};

export const getVillagesFromDB = async (db, location) => {
  console.log("Fetching villages for location:", location);
  // const [results] = await db.executeSql(
  //   `SELECT id AS loC_ID, village_Name FROM tbl_villages WHERE location = ?;`,
  //   [location]
  // );
  const [results] = await db.executeSql(
    `SELECT id AS loC_ID, village_Name FROM tbl_villages WHERE location = ?;`,
    [location.trim().toLowerCase()]
  );
  const rows = results.rows.raw();
  console.log("Villages returned:", rows);
  return rows;
};


export const getCountsFromDB = async (db, location, villageId) => {
  // const [results] = await db.executeSql(
  //   `SELECT tableName, count FROM tbl_counts WHERE location = ? AND villageId = ?;`,
  //   [location, villageId]
  // );
  const [results] = await db.executeSql(
    `SELECT tableName, count FROM tbl_counts WHERE location = ? AND villageId = ?;`,
    [location.trim().toLowerCase(), villageId]
  );

  const counts = {};
  results.rows.raw().forEach(row => {
    counts[row.tableName] = row.count;
  });
  return counts;
};

// ---------------------
// S_0 SCREEN
// ---------------------

export const createS0Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_0 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT UNIQUE,
      aC_Name TEXT,
      village_Name TEXT,
      block_Name TEXT,
      gram_Panchayat TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS0Local = async (db, payload) => {
  await db.executeSql(`
    INSERT OR REPLACE INTO tbl_S_0 
    (loc_ID, aC_Name, village_Name, block_Name, gram_Panchayat, synced)
    VALUES (?, ?, ?, ?, ?, 0);
  `, [
    payload.loc_ID,
    payload.aC_Name,
    payload.village_Name,
    payload.block_Name,
    payload.gram_Panchayat,
  ]);
};

export const getS0ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_0 WHERE loc_ID = ?;`,
    [locId]
  );
  return results.rows.length > 0 ? results.rows.item(0) : null;
};

export const getUnsyncedS0Data = async (db) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_0 WHERE synced = 0;`
  );
  return results.rows.raw();
};

export const markS0AsSynced = async (db, locId) => {
  await db.executeSql(
    `UPDATE tbl_S_0 SET synced = 1 WHERE loc_ID = ?;`,
    [locId]
  );
};


// ---------------------
// S_1 SCREEN
// ---------------------

export const createS1Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_1 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT UNIQUE,
      aC_Name TEXT,
      village_Name TEXT,
      area TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS1Local = async (db, payload) => {
  await db.executeSql(
    `
    INSERT OR REPLACE INTO tbl_S_1 
    (loc_ID, aC_Name, village_Name, area, synced)
    VALUES (?, ?, ?, ?, 0);
  `,
    [payload.loc_ID, payload.aC_Name, payload.village_Name, payload.area]
  );
};

export const getS1ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_1 WHERE loc_ID = ?;`,
    [locId]
  );
  return results.rows.length > 0 ? results.rows.item(0) : null;
};

export const getUnsyncedS1Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_1 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS1AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_1 SET synced = 1 WHERE loc_ID = ?;`, [locId]);
};


// ---------------------
// S_2 SCREEN
// ---------------------
export const createS2Table = async (db) => {
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS tbl_S_2 (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  loc_ID TEXT,
  ac_Name TEXT,
  village_Name TEXT,
  party TEXT,
  reasons TEXT,
  synced INTEGER DEFAULT 0
);`
  );
};

export const saveS2Local = async (db, payload) => {
  await db.executeSql(
    `INSERT INTO tbl_S_2 
(loc_ID, ac_Name, village_Name, party, reasons, synced)
VALUES (?, ?, ?, ?, ?, 0);`,
    [payload.loc_ID, payload.ac_Name, payload.village_Name, payload.party, payload.reasons]
  );
};

export const getS2ByLocId = async (db, locId, acName) => {
  const [results] = await db.executeSql(
    "SELECT * FROM tbl_S_2 WHERE loc_ID = ? AND ac_Name = ?;",
    [locId, acName]
  );
  return results.rows.length > 0 ? results.rows.item(0) : null;
};

export const getUnsyncedS2Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_2 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS2AsSynced = async (db, locId, acName) => {
  await db.executeSql(
    "UPDATE tbl_S_2 SET synced = 1 WHERE loc_ID = ? AND ac_Name = ?;",
    [locId, acName]
  );
};




// ---------------------
// S_3 SCREEN
// ---------------------
export const createS3Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_3 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT UNIQUE,
      ac_Name TEXT,
      village_Name TEXT,
      p_Name TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS3Local = async (db, payload) => {
  await db.executeSql(`
    INSERT OR REPLACE INTO tbl_S_3 
    (loc_ID, ac_Name, village_Name, p_Name, synced)
    VALUES (?, ?, ?, ?, 0);
  `, [
    payload.loc_ID,
    payload.ac_Name,
    payload.village_Name,
    payload.p_Name,
  ]);
};

export const getS3ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_3 WHERE loc_ID = ?;`,
    [locId]
  );
  return results.rows.length > 0 ? results.rows.item(0) : null;
};

export const getUnsyncedS3Data = async (db) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_3 WHERE synced = 0;`
  );
  return results.rows.raw();
};

export const markS3AsSynced = async (db, locId) => {
  await db.executeSql(
    `UPDATE tbl_S_3 SET synced = 1 WHERE loc_ID = ?;`,
    [locId]
  );
};


// ---------------------
// S_4 SCREEN
// ---------------------
export const createS4Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_4 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      aC_Name TEXT,
      p_Name TEXT,
      p_Community TEXT,
      p_Mobile TEXT,
      p_Party TEXT,
      date_of_Update TEXT,
      synced INTEGER DEFAULT 0
    )
  `);
};

export const saveS4Local = async (db, item, markUnsynced = true) => {
  await db.executeSql(
    `INSERT INTO tbl_S_4 
     (loc_ID, aC_Name, p_Name, p_Community, p_Mobile, p_Party, date_of_Update, synced)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      item.loc_ID,
      item.aC_Name,
      item.p_Name,
      item.p_Community,
      item.p_Mobile,
      item.p_Party,
      item.date_of_Update,
      markUnsynced ? 0 : 1,
    ]
  );
};

export const getS4ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_4 WHERE loc_ID = ?`,
    [locId]
  );
  return results.rows.length > 0 ? results.rows.raw() : [];
};

export const getUnsyncedS4Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_4 WHERE synced = 0`);
  return results.rows.raw();
};

export const markS4AsSynced = async (db, item) => {
  await db.executeSql(
    `UPDATE tbl_S_4 SET synced = 1 WHERE loc_ID = ? AND p_Name = ? AND p_Mobile = ? AND date_of_Update = ?`,
    [item.loc_ID, item.p_Name, item.p_Mobile, item.date_of_Update]
  );
};






// ---------------------
// S_5 SCREEN
// ---------------------
export const createS5Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_5 (
      id INTEGER PRIMARY KEY,
      loc_ID TEXT UNIQUE,
      aC_Name TEXT,
      village_Name TEXT,
      bjd TEXT,
      bjp TEXT,
      inc TEXT,
      others TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS5Local = async (db, payload) => {
  await db.executeSql(`
    INSERT OR REPLACE INTO tbl_S_5 
    (id, loc_ID, aC_Name, village_Name, bjd, bjp, inc, others, synced)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0);
  `, [
    payload.id,
    payload.loc_ID,
    payload.aC_Name,
    payload.village_Name,
    payload.bjd,
    payload.bjp,
    payload.inc,
    payload.others,
  ]);
};

export const getS5ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_5 WHERE loc_ID = ?;`, [locId]);
  return results.rows.length > 0 ? results.rows.item(0) : null;
};

export const getUnsyncedS5Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_5 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS5AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_5 SET synced = 1 WHERE loc_ID = ?;`, [locId]);
};




// ---------------------
// S_6 SCREEN
// ---------------------
// Create table
export const createS6Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_6 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      aC_Name TEXT,
      village_Name TEXT,
      mlA_Work_Done TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

// Save locally
export const saveS6Local = async (db, payloadArray) => {
  for (const payload of payloadArray) {
    await db.executeSql(`
      INSERT INTO tbl_S_6 (loc_ID, aC_Name, village_Name, mlA_Work_Done, synced)
      VALUES (?, ?, ?, ?, 0);
    `, [
      payload.loc_ID,
      payload.aC_Name,
      payload.village_Name,
      payload.mlA_Work_Done
    ]);
  }
};

// Get data by locId
export const getS6ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_6 WHERE loc_ID = ?;`,
    [locId]
  );
  return results.rows.raw(); // returns all rows (array of entries)
};

// Get unsynced
export const getUnsyncedS6Data = async (db) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_6 WHERE synced = 0;`
  );
  return results.rows.raw();
};

// Mark as synced
export const markS6AsSynced = async (db, locId) => {
  await db.executeSql(
    `UPDATE tbl_S_6 SET synced = 1 WHERE loc_ID = ?;`,
    [locId]
  );
};




// ---------------------
// S_7 SCREEN
// ---------------------


export const createS7Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_7 (
      loc_ID TEXT PRIMARY KEY,
      aC_Name TEXT,
      village_Name TEXT,
      power_Supply TEXT,
      condition_of_roads TEXT,
      drinking_Water TEXT,
      govt_Hospital TEXT,
      govt_School TEXT,
      means_of_employment TEXT,
      stray_animal TEXT,
      availability_of_manure TEXT,
      date_of_Update TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS7Local = async (db, payload) => {
  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_S_7 (
      loc_ID, aC_Name, village_Name, power_Supply, condition_of_roads, drinking_Water,
      govt_Hospital, govt_School, means_of_employment, stray_animal, availability_of_manure,
      date_of_Update, synced
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0);`,
    [
      payload.loc_ID,
      payload.aC_Name,
      payload.village_Name,
      payload.power_Supply,
      payload.condition_of_roads,
      payload.drinking_Water,
      payload.govt_Hospital,
      payload.govt_School,
      payload.means_of_employment,
      payload.stray_animal,
      payload.availability_of_manure,
      payload.date_of_Update,
    ]
  );
};

export const getS7ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_7 WHERE loc_ID = ?;`,
    [locId]
  );
  return results.rows.length > 0 ? results.rows.item(0) : null;
};

export const getUnsyncedS7Data = async (db) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_7 WHERE synced = 0;`
  );
  return results.rows.raw();
};

export const markS7AsSynced = async (db, locId) => {
  await db.executeSql(
    `UPDATE tbl_S_7 SET synced = 1 WHERE loc_ID = ?;`,
    [locId]
  );
};





// ---------------------
// S_8 SCREEN
// ---------------------
export const createS8Table = async (db) => {
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS tbl_S_8 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      aC_Name TEXT,
      village_Name TEXT,
      main_Needs_of_People TEXT,
      synced INTEGER DEFAULT 0
    );`
  );
};

export const saveS8Local = async (db, payloads, markUnsynced = true) => {
  for (const item of payloads) {
    await db.executeSql(
      `INSERT OR REPLACE INTO tbl_S_8 (id, loc_ID, aC_Name, village_Name, main_Needs_of_People, synced)
       VALUES (?, ?, ?, ?, ?, ?);`,
      [
        item.id === 0 ? null : item.id,
        item.loc_ID,
        item.aC_Name,
        item.village_Name,
        item.main_Needs_of_People,
        markUnsynced ? 0 : 1,
      ]
    );
  }
};


export const getS8ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_8 WHERE loc_ID = ? ORDER BY id ASC;`,
    [locId]
  );
  const rows = results.rows.raw();
  const filledForm = Array.from({ length: 10 }, (_, index) => ({
    id: rows[index]?.id || 0,
    need: rows[index]?.main_Needs_of_People || "",
  }));
  return filledForm;
};


export const getUnsyncedS8Data = async (db) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_8 WHERE synced = 0;`
  );
  return results.rows.raw();
};

export const markS8AsSynced = async (db, locId) => {
  await db.executeSql(
    `UPDATE tbl_S_8 SET synced = 1 WHERE loc_ID = ?;`,
    [locId]
  );
};




// ---------------------
// S_9 SCREEN
// ---------------------
export const createS9Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_9 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      aC_Name TEXT,
      village_Name TEXT,
      category TEXT,
      community TEXT,
      vote TEXT,
      imp_Name_1 TEXT,
      imp_Mobile_1 TEXT,
      party TEXT,
      imp_Name_2 TEXT,
      imp_Mobile_2 TEXT,
      party_2 TEXT,
      imp_Name_3 TEXT,
      imp_Mobile_3 TEXT,
      party_3 TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS9Local = async (db, entries) => {
  const insert = `
    INSERT OR REPLACE INTO tbl_S_9 (
      loc_ID, aC_Name, village_Name, category, community, vote,
      imp_Name_1, imp_Mobile_1, party,
      imp_Name_2, imp_Mobile_2, party_2,
      imp_Name_3, imp_Mobile_3, party_3, synced
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0);
  `;

  for (let entry of entries) {
    await db.executeSql(insert, [
      entry.loc_ID,
      entry.ac_Name,
      entry.village_Name,
      entry.category,
      entry.community,
      entry.vote,
      entry.imp_Name_1,
      entry.imp_Mobile_1,
      entry.party,
      entry.imp_Name_2,
      entry.imp_Mobile_2,
      entry.party_2,
      entry.imp_Name_3,
      entry.imp_Mobile_3,
      entry.party_3,
    ]);
  }
};

export const getUnsyncedS9Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_9 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS9AsSynced = async (db, loc_ID) => {
  await db.executeSql(`UPDATE tbl_S_9 SET synced = 1 WHERE loc_ID = ?;`, [loc_ID]);
};




// ---------------------
// S_10 SCREEN
// ---------------------
export const createS10Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_10 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      row_id TEXT UNIQUE,
      loc_ID TEXT,
      aC_Name TEXT,
      village_Name TEXT,
      party TEXT,
      worker_Name TEXT,
      community TEXT,
      gender TEXT,
      age TEXT,
      mobile TEXT,
      effect TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS10Local = async (db, payloadArray) => {
  const insertQuery = `
    INSERT OR REPLACE INTO tbl_S_10 
    (row_id, loc_ID, aC_Name, village_Name, party, worker_Name, community, gender, age, mobile, effect, synced)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0);
  `;

  for (const payload of payloadArray) {
    const rowId = `${payload.loc_ID}_${payload.party}_${payload.worker_Name}_${payload.mobile}`;
    await db.executeSql(insertQuery, [
      rowId,
      payload.loc_ID,
      payload.aC_Name,
      payload.village_Name,
      payload.party,
      payload.worker_Name,
      payload.community,
      payload.gender,
      payload.age,
      payload.mobile,
      payload.effect,
    ]);
  }
};

export const getUnsyncedS10Data = async (db) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_10 WHERE synced = 0;`
  );
  return results.rows.raw();
};

export const markS10AsSynced = async (db, rowId) => {
  await db.executeSql(
    `UPDATE tbl_S_10 SET synced = 1 WHERE row_id = ?;`,
    [rowId]
  );
};




// ---------------------
// S_11 SCREEN
// ---------------------
export const createS11Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_11 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      ac_Name TEXT,
      village_Name TEXT,
      party TEXT,
      worker_Name TEXT,
      community TEXT,
      gender TEXT,
      age TEXT,
      mobile TEXT,
      effect TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS11Local = async (db, payloadArray) => {
  const insert = `INSERT OR REPLACE INTO tbl_S_11 
    (loc_ID, ac_Name, village_Name, party, worker_Name, community, gender, age, mobile, effect, synced) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0);`;

  for (let p of payloadArray) {
    await db.executeSql(insert, [
      p.loc_ID, p.ac_Name, p.village_Name, p.party, p.worker_Name, p.community,
      p.gender, p.age, p.mobile, p.effect
    ]);
  }
};

export const getS11ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_11 WHERE loc_ID = ?`, [locId]);
  return results.rows.raw();
};

export const getUnsyncedS11Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_11 WHERE synced = 0`);
  return results.rows.raw();
};

export const markS11AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_11 SET synced = 1 WHERE loc_ID = ?`, [locId]);
};




// ---------------------
// S_12 SCREEN
// ---------------------
export const createS12Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_12 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT UNIQUE,
      village_Name TEXT,
      aC_Name TEXT,
      data TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS12Local = async (db, locId, villageName, acName, peopleArray) => {
  const jsonData = JSON.stringify(peopleArray);
  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_S_12 
      (loc_ID, village_Name, aC_Name, data, synced) 
      VALUES (?, ?, ?, ?, 0);`,
    [locId, villageName, acName, jsonData]
  );
};

export const getS12ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_12 WHERE loc_ID = ?;`, [locId]);
  if (results.rows.length > 0) {
    const row = results.rows.item(0);
    return {
      village_Name: row.village_Name,
      people: JSON.parse(row.data),
    };
  }
  return null;
};

export const getUnsyncedS12Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_12 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS12AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_12 SET synced = 1 WHERE loc_ID = ?;`, [locId]);
};




// ---------------------
// S_13 SCREEN
// ---------------------
export const createS13Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_13 (
      Loc_ID TEXT,
      AC_Name TEXT,
      Village_Name TEXT,
      Org_Name TEXT,
      Effect TEXT,
      Community TEXT,
      Imp_People TEXT,
      Mobile TEXT,
      Date_of_Update TEXT,
      synced INTEGER DEFAULT 0,
      PRIMARY KEY (Loc_ID, Org_Name)
    );
  `);
};

export const saveS13Local = async (db, org) => {
  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_S_13 
    (Loc_ID, AC_Name, Village_Name, Org_Name, Effect, Community, Imp_People, Mobile, Date_of_Update, synced)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0);`,
    [
      org.Loc_ID,
      org.AC_Name,
      org.Village_Name,
      org.Org_Name,
      org.Effect,
      org.Community,
      org.Imp_People,
      org.Mobile,
      org.Date_of_Update,
    ]
  );
};

export const getS13ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_13 WHERE Loc_ID = ?;`, [locId]);
  return results.rows.raw();
};

export const getUnsyncedS13Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_13 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS13AsSynced = async (db, locId, orgName) => {
  await db.executeSql(
    `UPDATE tbl_S_13 SET synced = 1 WHERE Loc_ID = ? AND Org_Name = ?;`,
    [locId, orgName]
  );
};






// ---------------------
// S_14 SCREEN
// ---------------------
export const createS14Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_14 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      json_data TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS14Local = async (db, payloadArray) => {
  const jsonData = JSON.stringify(payloadArray);
  const loc_ID = payloadArray[0]?.Loc_ID || '';
  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_S_14 (loc_ID, json_data, synced) VALUES (?, ?, 0);`,
    [loc_ID, jsonData]
  );
};

export const getS14ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT json_data FROM tbl_S_14 WHERE loc_ID = ?;`, [locId]);
  if (results.rows.length > 0) {
    const row = results.rows.item(0);
    return JSON.parse(row.json_data);
  }
  return [];
};

export const getUnsyncedS14Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_14 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS14AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_14 SET synced = 1 WHERE loc_ID = ?;`, [locId]);
};


// ---------------------
// S_15 SCREEN
// ---------------------
export const createS15Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_15 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT UNIQUE,
      data TEXT, -- stringified JSON array of agents
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS15Local = async (db, payload) => {
  const locId = payload[0]?.loc_ID;
  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_S_15 (loc_ID, data, synced) VALUES (?, ?, 0);`,
    [locId, JSON.stringify(payload)]
  );
};

export const getS15ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT data FROM tbl_S_15 WHERE loc_ID = ?;`, [locId]);
  if (results.rows.length > 0) {
    return JSON.parse(results.rows.item(0).data);
  }
  return [];
};

export const getUnsyncedS15Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_15 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS15AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_15 SET synced = 1 WHERE loc_ID = ?;`, [locId]);
};



// ---------------------
// S_16 SCREEN
// ---------------------
export const createS16Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_16 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      aC_Name TEXT,
      village_Name TEXT,
      data_json TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS16Local = async (db, locId, acName, villageName, officialsArray) => {
  const dataJson = JSON.stringify(officialsArray.map(off => ({
    Id: off.id,
    AC_Name: acName,
    Village_Name: villageName,
    Loc_ID: locId,
    Designation: off.post,
    Worker_Name: off.name,
    Gender: off.gender,
    Age: off.age,
    Community: off.community,
    Mobile: off.mobile,
    Date_of_Update: new Date().toISOString(),
  })));

  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_S_16 (loc_ID, aC_Name, village_Name, data_json, synced)
     VALUES (?, ?, ?, ?, 0);`,
    [locId, acName, villageName, dataJson]
  );
};

export const getS16ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT data_json FROM tbl_S_16 WHERE loc_ID = ?`, [locId]);
  if (results.rows.length > 0) {
    const json = results.rows.item(0).data_json;
    return JSON.parse(json);
  }
  return [];
};

export const getUnsyncedS16Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_16 WHERE synced = 0`);
  return results.rows.raw();
};

export const markS16AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_16 SET synced = 1 WHERE loc_ID = ?`, [locId]);
};








// ---------------------
// S_17 SCREEN
// ---------------------



export const createS17Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_17 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      ac_Name TEXT,
      village_Name TEXT,
      designation TEXT,
      worker_Name TEXT,
      community TEXT,
      gender TEXT,
      age TEXT,
      mobile TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS17Local = async (db, entries) => {
  const insertQuery = `
    INSERT INTO tbl_S_17 
    (loc_ID, ac_Name, village_Name, designation, worker_Name, community, gender, age, mobile, synced)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
  `;
  await db.executeSql(`DELETE FROM tbl_S_17 WHERE loc_ID = ?`, [entries[0]?.loc_ID]);
  for (const entry of entries) {
    await db.executeSql(insertQuery, [
      entry.loc_ID,
      entry.ac_Name,
      entry.village_Name,
      entry.designation,
      entry.worker_Name,
      entry.community,
      entry.gender,
      entry.age,
      entry.mobile,
    ]);
  }
};

export const getS17ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_17 WHERE loc_ID = ?`, [locId]);
  return results.rows.raw();
};

export const getUnsyncedS17Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_17 WHERE synced = 0`);
  return results.rows.raw();
};

export const markS17AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_17 SET synced = 1 WHERE loc_ID = ?`, [locId]);
};







// ---------------------
// S_18 SCREEN
// ---------------------
export const createS18Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_18 (
      id INTEGER PRIMARY KEY,
      loc_ID TEXT UNIQUE,
      ac_Name TEXT,
      village_Name TEXT,
      position TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS18Local = async (db, payload) => {
  await db.executeSql(
    `
    INSERT OR REPLACE INTO tbl_S_18 
    (id, loc_ID, ac_Name, village_Name, position, synced)
    VALUES (?, ?, ?, ?, ?, 0);
  `,
    [payload.id, payload.loc_ID, payload.ac_Name, payload.village_Name, payload.position]
  );
};

export const getS18ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_18 WHERE loc_ID = ?;`, [locId]);
  return results.rows.length > 0 ? results.rows.item(0) : null;
};

export const getUnsyncedS18Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_18 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS18AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_18 SET synced = 1 WHERE loc_ID = ?;`, [locId]);
};








// ---------------------
// S_19 SCREEN
// ---------------------
export const createS19Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_19 (
      id INTEGER,
      aC_Name TEXT,
      village_Name TEXT,
      loc_ID TEXT,
      person_Name TEXT,
      community TEXT,
      mobile TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS19Local = async (db, payload) => {
  await db.executeSql(`
    INSERT OR REPLACE INTO tbl_S_19 
    (id, aC_Name, village_Name, loc_ID, person_Name, community, mobile, synced) 
    VALUES (?, ?, ?, ?, ?, ?, ?, 0);
  `, [payload.id, payload.aC_Name, payload.village_Name, payload.loc_ID, payload.person_Name, payload.community, payload.mobile]);
};

export const getS19ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_19 WHERE loc_ID = ?;`, [locId]);
  return results.rows.raw();
};

export const getUnsyncedS19Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_19 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS19AsSynced = async (db, payload) => {
  await db.executeSql(
    `UPDATE tbl_S_19 SET synced = 1 WHERE loc_ID = ? AND person_Name = ? AND mobile = ?;`,
    [payload.loc_ID, payload.person_Name, payload.mobile]
  );
};







// ---------------------
// S_20 SCREEN
// ---------------------
export const createS20Table = async (db) => {
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS tbl_S_20 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT,
      aC_Name TEXT,
      village_Name TEXT,
      person_Name TEXT,
      community TEXT,
      mobile TEXT,
      synced INTEGER DEFAULT 0
    );
  `);
};

export const saveS20Local = async (db, item) => {
  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_S_20 
    (loc_ID, aC_Name, village_Name, person_Name, community, mobile, synced)
    VALUES (?, ?, ?, ?, ?, ?, 0);`,
    [
      item.loc_ID,
      item.aC_Name,
      item.village_Name,
      item.person_Name,
      item.community,
      item.mobile,
    ]
  );
};

export const getS20ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_20 WHERE loc_ID = ?;`,
    [locId]
  );
  return results.rows.raw();
};

export const getUnsyncedS20Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_20 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS20AsSynced = async (db, locId, person_Name) => {
  await db.executeSql(
    `UPDATE tbl_S_20 SET synced = 1 WHERE loc_ID = ? AND person_Name = ?;`,
    [locId, person_Name]
  );
};






// ---------------------
// S_21 SCREEN
// ---------------------

export const createS21Table = async (db) => {
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS tbl_S_21 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      loc_ID TEXT UNIQUE,
      aC_Name TEXT,
      village_Name TEXT,
      area TEXT,
      synced INTEGER DEFAULT 0
    );`
  );
};

export const saveS21Local = async (db, payload) => {
  await db.executeSql(
    `INSERT OR REPLACE INTO tbl_S_21 (loc_ID, aC_Name, village_Name, area, synced)
     VALUES (?, ?, ?, ?, 0);`,
    [payload.loc_ID, payload.aC_Name, payload.village_Name, payload.area]
  );
};

export const getS21ByLocId = async (db, locId) => {
  const [results] = await db.executeSql(
    `SELECT * FROM tbl_S_21 WHERE loc_ID = ?;`,
    [locId]
  );
  return results.rows.length > 0 ? results.rows.item(0) : null;
};

export const getUnsyncedS21Data = async (db) => {
  const [results] = await db.executeSql(`SELECT * FROM tbl_S_21 WHERE synced = 0;`);
  return results.rows.raw();
};

export const markS21AsSynced = async (db, locId) => {
  await db.executeSql(`UPDATE tbl_S_21 SET synced = 1 WHERE loc_ID = ?;`, [locId]);
};