import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setMuted(true); // the films are silent
Config.setRspack(true); // 14/12/2026: empacotador em Rust, bem mais rápido (X-GO)
