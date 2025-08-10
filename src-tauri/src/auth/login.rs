use crate::utils::{self, response::Response};
use pwhash::unix;
use tauri_plugin_store::StoreExt;
use uuid::Uuid;

#[tauri::command]
pub fn login(email: String, password: String, app_handler: tauri::AppHandle) -> Response<String> {
    let db = utils::db::connect();
    match db {
        Err(e) => {
            return Response {
                success: false,
                message: format!("Error connecting to database: {}", e.to_string()),
            };
        }

        Ok(mut conn) => {
            let result = conn.query("SELECT * FROM users WHERE email = $1", &[&email]);
            match result {
                Err(e) => {
                    return Response {
                        success: false,
                        message: format!("Error querying database: {}", e.to_string()),
                    };
                }

                Ok(rows) => {
                    if rows.len() == 0 {
                        return Response {
                            success: false,
                            message: "User not found".to_string(),
                        };
                    } else {
                        let password_hash: &str = rows[0].get("password");
                        if unix::verify(password, password_hash) {
                            let store = app_handler.store("config.json");
                            match store {
                                Err(e) => {
                                    return Response {
                                        success: false,
                                        message: format!(
                                            "Error storing user data: {}",
                                            e.to_string()
                                        ),
                                    };
                                }
                                Ok(store) => {
                                    let user_id: Uuid = rows[0].get("id");
                                    store.set("user_id", user_id.to_string());
                                    let response = store.save();
                                    match response {
                                        Err(e) => {
                                            return Response {
                                                success: false,
                                                message: format!(
                                                    "Error saving user data: {}",
                                                    e.to_string()
                                                ),
                                            };
                                        }
                                        Ok(_) => {
                                            return Response {
                                                success: true,
                                                message: user_id.to_string(),
                                            };
                                        }
                                    }
                                }
                            }
                        } else {
                            return Response {
                                success: false,
                                message: "Invalid email or password".to_string(),
                            };
                        }
                    }
                }
            }
        }
    }
}
