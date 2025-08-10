use crate::utils::{self, response::Response};
use pwhash::bcrypt;
use tauri_plugin_store::StoreExt;
use uuid::Uuid;

#[tauri::command]
pub fn register(
    firstName: String,
    lastName: String,
    email: String,
    password: String,
    app_handler: tauri::AppHandle,
) -> Response<String> {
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
                    if rows.len() > 0 {
                        return Response {
                            success: false,
                            message: "Email already registered".to_string(),
                        };
                    } else {
                        let password_hash = bcrypt::hash(password).unwrap();
                        let insert_result = conn.query(
              "INSERT INTO users (first_name, last_name, email, password) VALUES ($1, $2, $3, $4) RETURNING id",
              &[&firstName, &lastName, &email, &password_hash],
            );
                        match insert_result {
                            Err(e) => {
                                return Response {
                                    success: false,
                                    message: format!(
                                        "Error inserting into database: {}",
                                        e.to_string()
                                    ),
                                };
                            }
                            Ok(rows) => {
                                if rows.len() == 0 {
                                    return Response {
                                        success: false,
                                        message: "Registration failed".to_string(),
                                    };
                                } else {
                                    let user_id: Uuid = rows[0].get("id");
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
                                            store.set("user_id", user_id.to_string());
                                            Response {
                                                success: true,
                                                message: user_id.to_string(),
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
