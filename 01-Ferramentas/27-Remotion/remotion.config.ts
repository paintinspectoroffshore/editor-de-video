import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setCrf(18);
Config.setPixelFormat("yuv420p");
Config.setChromiumDisableWebSecurity(true);
Config.setRspack(true); // 14/12/2026: empacotador em Rust (bundle 215 s -> 14 s medido no motor.mjs)
