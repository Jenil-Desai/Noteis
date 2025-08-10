use postgres::{Client, NoTls};

pub fn connect() -> Result<Client, postgres::Error> {
    let client = Client::connect(
        "host=localhost user=postgres password=postgres dbname=noteis",
        NoTls,
    )?;
    Ok(client)
}
