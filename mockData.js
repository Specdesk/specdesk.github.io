// Auto-generated from devices.json by scripts/update-catalog.mjs. Do not edit manually.
const CAT_ORDER = { phone: 0, tablet: 1, laptop: 2 };

export function sortDevices(list) {
  return [...list].sort((a, b) => {
    const ca = CAT_ORDER[a.category] ?? 9, cb = CAT_ORDER[b.category] ?? 9;
    if (ca !== cb) return ca - cb;
    const br = (a.brand || '').localeCompare(b.brand || '');
    if (br !== 0) return br;
    const yr = (b.releaseYear || 0) - (a.releaseYear || 0);
    if (yr !== 0) return yr;
    return (a.name || '').localeCompare(b.name || '');
  });
}

export const MOCK = [
  {
    "id": "iphone-18-pro",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 18 Pro",
    "releaseYear": 2026,
    "dimensions": {
      "heightMm": 150,
      "widthMm": 71.9,
      "thicknessMm": 8.75,
      "weightGrams": 211
    },
    "visuals": {
      "frameColor": "#6b2737",
      "backColor": "#6b2737",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.3,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2622x1206",
        "refreshHz": 120,
        "peakNits": 3000
      },
      "performance": {
        "chipset": "A20 Pro",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4056 mAh",
        "wiredWatts": 60,
        "wirelessWatts": 25
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP triple, variable-aperture main, 4x telephoto",
        "portsOrSensors": "USB-C, Wi-Fi 7, Apple C2 modem"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 164900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-18-pro-max",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 18 Pro Max",
    "releaseYear": 2026,
    "dimensions": {
      "heightMm": 163.4,
      "widthMm": 78,
      "thicknessMm": 8.75,
      "weightGrams": 249
    },
    "visuals": {
      "frameColor": "#c9ced6",
      "backColor": "#c9ced6",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.9,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2868x1320",
        "refreshHz": 120,
        "peakNits": 3000
      },
      "performance": {
        "chipset": "A20 Pro",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "Not published",
        "wiredWatts": 60,
        "wirelessWatts": 25
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP triple, variable-aperture main, 4x telephoto",
        "portsOrSensors": "USB-C, Wi-Fi 7, Apple C2 modem"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 179900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-17",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 17",
    "releaseYear": 2025,
    "dimensions": {
      "heightMm": 149.6,
      "widthMm": 71.5,
      "thicknessMm": 7.95,
      "weightGrams": 177
    },
    "visuals": {
      "frameColor": "#b8c3d1",
      "backColor": "#9db4d6",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.3,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2622x1206",
        "refreshHz": 120,
        "peakNits": 3000
      },
      "performance": {
        "chipset": "A19",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3692 mAh",
        "wiredWatts": 40,
        "wirelessWatts": 25
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP Fusion Main + 48MP Ultra Wide, 18MP Center Stage front",
        "portsOrSensors": "USB-C, Wi-Fi 7, Ceramic Shield 2"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 82900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-17-pro",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 17 Pro",
    "releaseYear": 2025,
    "dimensions": {
      "heightMm": 150,
      "widthMm": 71.9,
      "thicknessMm": 8.75,
      "weightGrams": 206
    },
    "visuals": {
      "frameColor": "#c8692a",
      "backColor": "#c8692a",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.3,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2622x1206",
        "refreshHz": 120,
        "peakNits": 3000
      },
      "performance": {
        "chipset": "A19 Pro",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3988 mAh",
        "wiredWatts": 40,
        "wirelessWatts": 25
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP triple, 4x telephoto (8x optical-quality)",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, LiDAR"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 134900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-16",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 16",
    "releaseYear": 2024,
    "dimensions": {
      "heightMm": 147.6,
      "widthMm": 71.6,
      "thicknessMm": 7.8,
      "weightGrams": 170
    },
    "visuals": {
      "frameColor": "#bcc4c8",
      "backColor": "#6a8f9e",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED",
        "resolution": "2556x1179",
        "refreshHz": 60,
        "peakNits": 2000
      },
      "performance": {
        "chipset": "A18",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3561 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 25
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP Fusion + 12MP Ultra Wide, Camera Control",
        "portsOrSensors": "USB-C (USB 2), Wi-Fi 7"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 79900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-16-pro",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 16 Pro",
    "releaseYear": 2024,
    "dimensions": {
      "heightMm": 149.6,
      "widthMm": 71.5,
      "thicknessMm": 8.25,
      "weightGrams": 199
    },
    "visuals": {
      "frameColor": "#a9835f",
      "backColor": "#a9835f",
      "screenWallpaperGradient": [
        "#ff9a9e",
        "#fad0c4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.3,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2622x1206",
        "refreshHz": 120,
        "peakNits": 2000
      },
      "performance": {
        "chipset": "A18 Pro",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3582 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 25
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP Fusion + 48MP Ultra Wide + 5x telephoto, Camera Control",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, LiDAR"
      },
      "build": {
        "frameMaterial": "Titanium",
        "ip": "IP68"
      }
    },
    "priceInr": 119900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-15",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 15",
    "releaseYear": 2023,
    "dimensions": {
      "heightMm": 147.6,
      "widthMm": 71.6,
      "thicknessMm": 7.8,
      "weightGrams": 171
    },
    "visuals": {
      "frameColor": "#bdb7b0",
      "backColor": "#f1d6d4",
      "screenWallpaperGradient": [
        "#f093fb",
        "#f5576c"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED",
        "resolution": "2556x1179",
        "refreshHz": 60,
        "peakNits": 2000
      },
      "performance": {
        "chipset": "A16 Bionic",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3349 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP main, Dynamic Island",
        "portsOrSensors": "USB-C (USB 2), Wi-Fi 6, UWB"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 79900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-15-pro",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 15 Pro",
    "releaseYear": 2023,
    "dimensions": {
      "heightMm": 146.6,
      "widthMm": 70.6,
      "thicknessMm": 8.25,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#6e6a66",
      "backColor": "#6e6a66",
      "screenWallpaperGradient": [
        "#fda085",
        "#f6d365"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2556x1179",
        "refreshHz": 120,
        "peakNits": 2000
      },
      "performance": {
        "chipset": "A17 Pro",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3274 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP main + 3x telephoto, Action button",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 6E, LiDAR"
      },
      "build": {
        "frameMaterial": "Titanium",
        "ip": "IP68"
      }
    },
    "priceInr": 134900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-14",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 14",
    "releaseYear": 2022,
    "dimensions": {
      "heightMm": 146.7,
      "widthMm": 71.5,
      "thicknessMm": 7.8,
      "weightGrams": 172
    },
    "visuals": {
      "frameColor": "#a8adb5",
      "backColor": "#bda6d6",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED",
        "resolution": "2532x1170",
        "refreshHz": 60,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "A15 Bionic",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3279 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "Dual 12MP, Photonic Engine",
        "portsOrSensors": "Lightning, Wi-Fi 6, Crash Detection"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 79900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-14-pro",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 14 Pro",
    "releaseYear": 2022,
    "dimensions": {
      "heightMm": 147.5,
      "widthMm": 71.5,
      "thicknessMm": 7.85,
      "weightGrams": 206
    },
    "visuals": {
      "frameColor": "#3d3a38",
      "backColor": "#2b2a2e",
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2556x1179",
        "refreshHz": 120,
        "peakNits": 2000
      },
      "performance": {
        "chipset": "A16 Bionic",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3200 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP main + 3x telephoto, Dynamic Island",
        "portsOrSensors": "Lightning, Wi-Fi 6, LiDAR"
      },
      "build": {
        "frameMaterial": "Stainless steel",
        "ip": "IP68"
      }
    },
    "priceInr": 129900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-13",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 13",
    "releaseYear": 2021,
    "dimensions": {
      "heightMm": 146.7,
      "widthMm": 71.5,
      "thicknessMm": 7.65,
      "weightGrams": 174
    },
    "visuals": {
      "frameColor": "#9ea3ab",
      "backColor": "#1f2430",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED",
        "resolution": "2532x1170",
        "refreshHz": 60,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "A15 Bionic",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3227 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "Dual 12MP, sensor-shift stabilisation",
        "portsOrSensors": "Lightning, Wi-Fi 6, MagSafe"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 79900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-13-pro",
    "category": "phone",
    "brand": "Apple",
    "name": "iPhone 13 Pro",
    "releaseYear": 2021,
    "dimensions": {
      "heightMm": 146.7,
      "widthMm": 71.5,
      "thicknessMm": 7.65,
      "weightGrams": 204
    },
    "visuals": {
      "frameColor": "#8a97a6",
      "backColor": "#6f8aa5",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2532x1170",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "A15 Bionic",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3095 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "Triple 12MP with 3x telephoto",
        "portsOrSensors": "Lightning, Wi-Fi 6, LiDAR"
      },
      "build": {
        "frameMaterial": "Stainless steel",
        "ip": "IP68"
      }
    },
    "priceInr": 119900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "galaxy-s25-ultra",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S25 Ultra",
    "releaseYear": 2025,
    "dimensions": {
      "heightMm": 162.8,
      "widthMm": 77.6,
      "thicknessMm": 8.2,
      "weightGrams": 218
    },
    "visuals": {
      "frameColor": "#8f939a",
      "backColor": "#6b7280",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.9,
        "type": "Dynamic AMOLED 2X",
        "resolution": "3120x1440",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": "Snapdragon 8 Elite for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP quad camera + 50MP periscope, S Pen",
        "portsOrSensors": "USB-C, Wi-Fi 7, Ultrasonic fingerprint"
      },
      "build": {
        "frameMaterial": "Titanium",
        "ip": "IP68"
      }
    },
    "priceInr": 129999,
    "sourceUrl": "https://www.samsung.com/in/smartphones/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "ipad-air-11-m4",
    "category": "tablet",
    "brand": "Apple",
    "name": "iPad Air 11-inch (M4)",
    "releaseYear": 2026,
    "dimensions": {
      "heightMm": 247.6,
      "widthMm": 178.5,
      "thicknessMm": 6.1,
      "weightGrams": 464
    },
    "visuals": {
      "frameColor": "#6f8aa5",
      "backColor": "#6f8aa5",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 11,
        "type": "Liquid Retina LCD",
        "resolution": "2360x1640",
        "refreshHz": 60,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Apple M4",
        "ramGb": 12,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "28.93 Wh",
        "wiredWatts": 20,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP rear, 12MP landscape front",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, Touch ID"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "priceInr": 64900,
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "ipad-air-13-m4",
    "category": "tablet",
    "brand": "Apple",
    "name": "iPad Air 13-inch (M4)",
    "releaseYear": 2026,
    "dimensions": {
      "heightMm": 280.6,
      "widthMm": 214.9,
      "thicknessMm": 6.1,
      "weightGrams": 617
    },
    "visuals": {
      "frameColor": "#8e939c",
      "backColor": "#8e939c",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 13,
        "type": "Liquid Retina LCD",
        "resolution": "2732x2048",
        "refreshHz": 60,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Apple M4",
        "ramGb": 12,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "36.59 Wh",
        "wiredWatts": 20,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP rear, 12MP landscape front",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, Touch ID"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "priceInr": 84900,
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "ipad-pro-11-m5",
    "category": "tablet",
    "brand": "Apple",
    "name": "iPad Pro 11-inch (M5)",
    "releaseYear": 2025,
    "dimensions": {
      "heightMm": 249.7,
      "widthMm": 177.5,
      "thicknessMm": 5.3,
      "weightGrams": 444
    },
    "visuals": {
      "frameColor": "#a7adb8",
      "backColor": "#a7adb8",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 11,
        "type": "Ultra Retina XDR tandem OLED (ProMotion)",
        "resolution": "2420x1668",
        "refreshHz": 120,
        "peakNits": 1600
      },
      "performance": {
        "chipset": "Apple M5",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "31.29 Wh",
        "wiredWatts": null,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP rear, 12MP landscape Center Stage front",
        "portsOrSensors": "Thunderbolt / USB4, Wi-Fi 7, Face ID"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "priceInr": 99900,
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "ipad-pro-13-m5",
    "category": "tablet",
    "brand": "Apple",
    "name": "iPad Pro 13-inch (M5)",
    "releaseYear": 2025,
    "dimensions": {
      "heightMm": 281.6,
      "widthMm": 215.5,
      "thicknessMm": 5.1,
      "weightGrams": 579
    },
    "visuals": {
      "frameColor": "#2a2b2e",
      "backColor": "#2a2b2e",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 13,
        "type": "Ultra Retina XDR tandem OLED (ProMotion)",
        "resolution": "2752x2064",
        "refreshHz": 120,
        "peakNits": 1600
      },
      "performance": {
        "chipset": "Apple M5",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "38.99 Wh",
        "wiredWatts": null,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP rear, 12MP landscape Center Stage front",
        "portsOrSensors": "Thunderbolt / USB4, Wi-Fi 7, Face ID"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "priceInr": 129900,
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "macbook-air-13-m5",
    "category": "laptop",
    "brand": "Apple",
    "name": "MacBook Air 13-inch (M5)",
    "releaseYear": 2026,
    "dimensions": {
      "heightMm": 215,
      "widthMm": 304.1,
      "thicknessMm": 11.3,
      "weightGrams": 1230
    },
    "visuals": {
      "frameColor": "#9ca3af",
      "backColor": "#9ca3af",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "lenses": 0
    },
    "specs": {
      "display": {
        "sizeInches": 13.6,
        "type": "Liquid Retina",
        "resolution": "2560x1664",
        "refreshHz": 60,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Apple M5",
        "ramGb": 16,
        "storageGb": 512,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "53.8 Wh",
        "wiredWatts": 70,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP Center Stage webcam with Desk View",
        "portsOrSensors": "2x Thunderbolt 4, MagSafe 3, headphone jack"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "priceInr": 119900,
    "sourceUrl": "https://www.apple.com/in/mac/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "macbook-air-15-m5",
    "category": "laptop",
    "brand": "Apple",
    "name": "MacBook Air 15-inch (M5)",
    "releaseYear": 2026,
    "dimensions": {
      "heightMm": 237.6,
      "widthMm": 340.4,
      "thicknessMm": 11.5,
      "weightGrams": 1510
    },
    "visuals": {
      "frameColor": "#b8c3d1",
      "backColor": "#b8c3d1",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 0
    },
    "specs": {
      "display": {
        "sizeInches": 15.3,
        "type": "Liquid Retina",
        "resolution": "2880x1864",
        "refreshHz": 60,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Apple M5",
        "ramGb": 16,
        "storageGb": 512,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "66.5 Wh",
        "wiredWatts": 70,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP Center Stage webcam with Desk View",
        "portsOrSensors": "2x Thunderbolt 4, MagSafe 3, headphone jack"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "priceInr": 144900,
    "sourceUrl": "https://www.apple.com/in/mac/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "macbook-pro-14-m6",
    "category": "laptop",
    "brand": "Apple",
    "name": "MacBook Pro 14-inch (M6)",
    "releaseYear": 2026,
    "dimensions": {
      "heightMm": 221.2,
      "widthMm": 312.6,
      "thicknessMm": 15.5,
      "weightGrams": 1550
    },
    "visuals": {
      "frameColor": "#2a2b2e",
      "backColor": "#2a2b2e",
      "screenWallpaperGradient": [
        "#ff9a9e",
        "#fad0c4"
      ],
      "lenses": 0
    },
    "specs": {
      "display": {
        "sizeInches": 14.2,
        "type": "Liquid Retina XDR (ProMotion)",
        "resolution": "3024x1964",
        "refreshHz": 120,
        "peakNits": 1600
      },
      "performance": {
        "chipset": "Apple M6",
        "ramGb": 16,
        "storageGb": 1024,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "72.6 Wh",
        "wiredWatts": 70,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP Center Stage webcam, studio-quality mics",
        "portsOrSensors": "3x Thunderbolt, HDMI, SDXC, MagSafe 3"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "priceInr": 239900,
    "sourceUrl": "https://www.apple.com/in/mac/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "asus-zenbook-s14-ux5406",
    "category": "laptop",
    "brand": "ASUS",
    "name": "Zenbook S 14 OLED (UX5406)",
    "releaseYear": 2024,
    "dimensions": {
      "heightMm": 214.7,
      "widthMm": 310.3,
      "thicknessMm": 11.9,
      "weightGrams": 1200
    },
    "visuals": {
      "frameColor": "#9ea3aa",
      "backColor": "#9ea3aa",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 0
    },
    "specs": {
      "display": {
        "sizeInches": 14,
        "type": "3K ASUS Lumina OLED",
        "resolution": "2880x1800",
        "refreshHz": 120,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Intel Core Ultra 7 256V",
        "ramGb": 16,
        "storageGb": 512,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "77 Wh",
        "wiredWatts": 65,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "primaryFeature": "FHD IR webcam, Wi-Fi 7, Copilot+ PC",
        "portsOrSensors": "Thunderbolt 4, USB-C, HDMI, 3.5mm audio jack"
      },
      "build": {
        "frameMaterial": "Ceraluminum",
        "ip": "None"
      }
    },
    "priceInr": 142990,
    "sourceUrl": "https://www.asus.com/in/laptops/for-home/zenbook/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  }
];
