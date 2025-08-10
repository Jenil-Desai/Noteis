use crate::utils::{self, response::Response};

#[tauri::command]
pub fn create_folder(name: String, icon_name: String, user_id: String) -> Response<String> {
    let db = utils::db::connect();
    match db {
        Err(e) => Response {
            success: false,
            message: format!("Error connecting to database: {}", e.to_string()),
        },
        Ok(mut conn) => {
            let cleaned_user_id = user_id.trim_matches('"');
            let user_uuid = uuid::Uuid::parse_str(cleaned_user_id);
            match user_uuid {
                Err(e) => Response {
                    success: false,
                    message: format!("Invalid user ID: {}", e.to_string()),
                },
                Ok(uuid) => {
                    let result = conn.execute(
                        "INSERT INTO folders (name,icon_name,user_id) VALUES ($1,$2,$3)",
                        &[&name, &icon_name, &uuid],
                    );

                    match result {
                        Err(e) => Response {
                            success: false,
                            message: format!("Error creating folder: {}", e.to_string()),
                        },
                        Ok(_) => Response {
                            success: true,
                            message: "Folder created successfully".to_string(),
                        },
                    }
                }
            }
        }
    }
}
