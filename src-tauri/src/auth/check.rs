use tauri_plugin_store::StoreExt;

use crate::utils::response::Response;

#[tauri::command]
pub fn is_logged_in(app_handler: tauri::AppHandle) -> bool {
    let store = app_handler.store("config.json");
    match store {
        Ok(store) => {
            let user_id = store.get("user_id");
            match user_id {
                Some(_) => true,
                None => false,
            }
        }
        Err(_) => false,
    }
}

#[tauri::command]
pub fn get_user_id(app_handler: tauri::AppHandle) -> String {
    let store = app_handler.store("config.json");
    match store {
        Ok(store) => {
            let user_id = store.get("user_id");
            match user_id {
                Some(id) => id.to_string(),
                None => "".to_string(),
            }
        }
        Err(_) => "".to_string(),
    }
}

#[tauri::command]
pub fn log_out(app_handler: tauri::AppHandle) -> Response<String> {
    let store = app_handler.store("config.json");
    match store {
        Ok(store) => {
            store.delete("user_id");
            Response {
                success: true,
                message: "Logged out successfully".to_string(),
            }
        }
        Err(e) => Response {
            success: false,
            message: format!("Failed to log out: {}", e),
        },
    }
}
