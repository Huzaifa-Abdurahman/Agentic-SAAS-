using Microsoft.Data.Sqlite;

namespace backend.DAL
{
	public static class Database
	{
		public static SqliteConnection GetConnection()
		{
			var conn = new SqliteConnection(@"Data Source=C:\\Users\\ArslanX\\Desktop\\angular-saas\\agentic-saas\\backend\\Data\\user.db");
			conn.Open(); 
			return conn;
		}

    internal static void Init()
    {
      throw new NotImplementedException();
    }
  }
}
/*
using Microsoft.Data.Sqlite;

namespace Backend.DAL
{
    public static class Database
    {
        public static SqliteConnection GetConnection()
        {
            var conn = new SqliteConnection(
                @"Data Source=C:\Users\ArslanX\Desktop\angular-saas\agentic-saas\backend\Data\pricing.db"
            );
            conn.Open();
            return conn;
        }

        public static void Init()
        {
            using var conn = GetConnection();
            using var cmd = conn.CreateCommand();

            cmd.CommandText =
            @"
            CREATE TABLE IF NOT EXISTS PricingPlans (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                Name TEXT NOT NULL,
                Price INTEGER NOT NULL,
                Featured INTEGER NOT NULL,
                Features TEXT NOT NULL
            );
            ";

            cmd.ExecuteNonQuery();
        }
    }
}
*/