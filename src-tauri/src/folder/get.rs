use crate::{
    folder::types::Folder,
    utils::{self, response::Response},
};

#[tauri::command]
pub fn get_folders(user_id: String) -> Response<String> {
    let db = utils::db::connect();
    match db {
        Err(e) => Response {
            success: false,
            message: format!("Database error: {}", e),
        },
        Ok(mut conn) => {
            let cleaned_user_id = user_id.trim_matches('"');
            let user_uuid = uuid::Uuid::parse_str(cleaned_user_id);
            match user_uuid {
                Err(e) => Response {
                    success: false,
                    message: format!("Invalid user ID: {}", e),
                },
                Ok(uuid) => {
                    let result = conn.query("SELECT * FROM folders WHERE user_id = $1", &[&uuid]);
                    match result {
                        Err(e) => Response {
                            success: false,
                            message: format!("Database error: {}", e),
                        },
                        Ok(rows) => {
                            let mut folders: Vec<Folder> = Vec::new();
                            for row in rows {
                                folders.push(Folder {
                                    id: row.get("id"),
                                    name: row.get("name"),
                                    icon_name: row.get("icon_name"),
                                    user_id: row.get("user_id"),
                                });
                            }
                            Response {
                                success: true,
                                message: serde_json::to_string(&folders).unwrap(),
                            }
                        }
                    }
                }
            }
        }
    }
}
