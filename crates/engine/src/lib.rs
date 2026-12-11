//! The audio engine.
//!
//! This crate is `no_std` on purpose: it cannot open files, use the network,
//! read the clock or start threads, so it behaves the same in a browser, in a
//! desktop app and in tests. Anything that touches the outside world belongs
//! in a shell around the engine, never here.
#![no_std]

pub mod crossfader;
