use crate::{ utils::log};
use serde::ser::Serializer;
use serde::{Deserialize, Serialize};
use serde_wasm_bindgen::{from_value, to_value};
use wasm_bindgen::convert::{FromWasmAbi, IntoWasmAbi, WasmAbi};
use wasm_bindgen::prelude::*;
use web_sys::js_sys::{Array, Map, Object, Reflect};


pub mod utils;

use std::time::{Duration, SystemTime, UNIX_EPOCH};
use wasm_bindgen::prelude::*;

// This is a simple function to demonstrate WebAssembly integration.
#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("Hello, {}! this mess come from wasm", name)
}
