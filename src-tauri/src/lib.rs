mod auth;
mod folder;
mod utils;

use auth::{check, login, register};
use folder::{get, new};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_store::Builder::new().build())
        .invoke_handler(tauri::generate_handler![
            register::register,
            login::login,
            check::is_logged_in,
            check::get_user_id,
            check::log_out,
            new::create_folder,
            get::get_folders,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
