using Microsoft.Data.Sqlite;

namespace backend.DAL
{
    public static class Database1
    {
    public static SqliteConnection GetConnection()
    {
        var conn = new SqliteConnection(@"Data Source=C:\\Users\\ArslanX\\Desktop\\angular-saas\\agentic-saas\\backend\\Data\\Std.db");
        conn.Open();
        return conn;
        
    }

    internal static void Init()
    {
        throw new NotImplementedException();
    }
    }
}
