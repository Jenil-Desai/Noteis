use serde::Serialize;
use uuid::Uuid;

#[derive(Serialize)]
pub struct Folder {
    pub id: Uuid,
    pub name: String,
    pub icon_name: String,
    pub user_id: Uuid,
}
