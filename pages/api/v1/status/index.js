import database from "infra/database.js";

async function status(request, response) {
  const updatedAt = new Date().toISOString();
  const versionQuery = await database.query("show server_version;");
  const versionResult = versionQuery.rows[0];
  const maxConnectionsQuery = await database.query("show max_connections;");
  const databaseName = process.env.POSTGRES_DB;
  const maxConnectionsResult = maxConnectionsQuery.rows[0];
  const connectionsQuery = await database.query({
    text: `select 
        count(1)::int as active_connections 
     from 
        pg_stat_activity
     where 
        datname = $1;`,
    values: [databaseName],
  });
  const connectionsResult = connectionsQuery.rows[0];

  response.status(200).json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: versionResult.server_version,
        max_connections: parseInt(maxConnectionsResult.max_connections),
        active_connections: connectionsResult.active_connections,
      },
    },
  });
}

export default status;
