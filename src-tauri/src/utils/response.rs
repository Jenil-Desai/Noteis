#[derive(serde::Serialize, serde::Deserialize, Debug)]
pub struct Response<T> {
    pub success: bool,
    pub message: T,
}
