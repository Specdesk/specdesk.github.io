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
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "brand": "Apple",
    "specs": {
      "display": {
        "peakNits": 3000,
        "type": "Super Retina XDR OLED (ProMotion)",
        "refreshHz": 120,
        "resolution": "2622x1206",
        "sizeInches": 6.3
      },
      "battery": {
        "wirelessWatts": 25,
        "capacity": "4056 mAh",
        "wiredWatts": 60
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "A20 Pro",
        "storageGb": 256,
        "ramGb": 12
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
    "dimensions": {
      "widthMm": 71.9,
      "heightMm": 150,
      "weightGrams": 211,
      "thicknessMm": 8.75
    },
    "priceInr": 164900,
    "name": "iPhone 18 Pro",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#6b2737",
      "frameColor": "#6b2737",
      "lenses": 3
    },
    "category": "phone",
    "releaseYear": 2026
  },
  {
    "id": "iphone-18-pro-max",
    "visuals": {
      "lenses": 3,
      "backColor": "#c9ced6",
      "frameColor": "#c9ced6",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ]
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "name": "iPhone 18 Pro Max",
    "priceInr": 179900,
    "dimensions": {
      "widthMm": 78,
      "heightMm": 163.4,
      "thicknessMm": 8.75,
      "weightGrams": 249
    },
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "brand": "Apple",
    "category": "phone",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "48MP triple, variable-aperture main, 4x telephoto",
        "portsOrSensors": "USB-C, Wi-Fi 7, Apple C2 modem"
      },
      "performance": {
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null,
        "chipset": "A20 Pro"
      },
      "display": {
        "resolution": "2868x1320",
        "refreshHz": 120,
        "type": "Super Retina XDR OLED (ProMotion)",
        "peakNits": 3000,
        "sizeInches": 6.9
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum"
      },
      "battery": {
        "wirelessWatts": 25,
        "wiredWatts": 60,
        "capacity": "Not published"
      }
    },
    "releaseYear": 2026
  },
  {
    "id": "iphone-17",
    "specs": {
      "battery": {
        "wiredWatts": 40,
        "capacity": "3692 mAh",
        "wirelessWatts": 25
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 7, Ceramic Shield 2",
        "primaryFeature": "48MP Fusion Main + 48MP Ultra Wide, 18MP Center Stage front"
      },
      "performance": {
        "storageGb": 256,
        "benchmarkScore": null,
        "ramGb": 8,
        "chipset": "A19"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      },
      "display": {
        "peakNits": 3000,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2622x1206",
        "refreshHz": 120,
        "sizeInches": 6.3
      }
    },
    "brand": "Apple",
    "category": "phone",
    "name": "iPhone 17",
    "releaseYear": 2025,
    "visuals": {
      "lenses": 2,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#b8c3d1",
      "backColor": "#9db4d6"
    },
    "priceInr": 82900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "dimensions": {
      "heightMm": 149.6,
      "widthMm": 71.5,
      "weightGrams": 177,
      "thicknessMm": 7.95
    },
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-17-pro",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "name": "iPhone 17 Pro",
    "brand": "Apple",
    "specs": {
      "battery": {
        "capacity": "3988 mAh",
        "wiredWatts": 40,
        "wirelessWatts": 25
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP triple, 4x telephoto (8x optical-quality)",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, LiDAR"
      },
      "performance": {
        "ramGb": 12,
        "chipset": "A19 Pro",
        "benchmarkScore": null,
        "storageGb": 256
      },
      "display": {
        "sizeInches": 6.3,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2622x1206",
        "refreshHz": 120,
        "peakNits": 3000
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "priceInr": 134900,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "releaseYear": 2025,
    "visuals": {
      "frameColor": "#c8692a",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3,
      "backColor": "#c8692a"
    },
    "dimensions": {
      "thicknessMm": 8.75,
      "weightGrams": 206,
      "widthMm": 71.9,
      "heightMm": 150
    },
    "category": "phone"
  },
  {
    "id": "iphone-16",
    "category": "phone",
    "dimensions": {
      "widthMm": 71.6,
      "heightMm": 147.6,
      "thicknessMm": 7.8,
      "weightGrams": 170
    },
    "priceInr": 79900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "specs": {
      "display": {
        "resolution": "2556x1179",
        "sizeInches": 6.1,
        "peakNits": 2000,
        "refreshHz": 60,
        "type": "Super Retina XDR OLED"
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP Fusion + 12MP Ultra Wide, Camera Control",
        "portsOrSensors": "USB-C (USB 2), Wi-Fi 7"
      },
      "performance": {
        "storageGb": 128,
        "benchmarkScore": null,
        "chipset": "A18",
        "ramGb": 8
      },
      "battery": {
        "capacity": "3561 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 25
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum"
      }
    },
    "releaseYear": 2024,
    "name": "iPhone 16",
    "brand": "Apple",
    "visuals": {
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 2,
      "frameColor": "#bcc4c8",
      "backColor": "#6a8f9e"
    },
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-16-pro",
    "name": "iPhone 16 Pro",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff9a9e",
        "#fad0c4"
      ],
      "frameColor": "#a9835f",
      "backColor": "#a9835f",
      "lenses": 3
    },
    "category": "phone",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "dimensions": {
      "thicknessMm": 8.25,
      "weightGrams": 199,
      "widthMm": 71.5,
      "heightMm": 149.6
    },
    "releaseYear": 2024,
    "brand": "Apple",
    "specs": {
      "display": {
        "sizeInches": 6.3,
        "peakNits": 2000,
        "resolution": "2622x1206",
        "refreshHz": 120,
        "type": "Super Retina XDR OLED (ProMotion)"
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP Fusion + 48MP Ultra Wide + 5x telephoto, Camera Control",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, LiDAR"
      },
      "performance": {
        "ramGb": 8,
        "benchmarkScore": null,
        "storageGb": 128,
        "chipset": "A18 Pro"
      },
      "battery": {
        "wiredWatts": 20,
        "capacity": "3582 mAh",
        "wirelessWatts": 25
      },
      "build": {
        "frameMaterial": "Titanium",
        "ip": "IP68"
      }
    },
    "priceInr": 119900
  },
  {
    "id": "iphone-15",
    "category": "phone",
    "releaseYear": 2023,
    "visuals": {
      "backColor": "#f1d6d4",
      "lenses": 2,
      "frameColor": "#bdb7b0",
      "screenWallpaperGradient": [
        "#f093fb",
        "#f5576c"
      ]
    },
    "specs": {
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum"
      },
      "display": {
        "peakNits": 2000,
        "resolution": "2556x1179",
        "sizeInches": 6.1,
        "refreshHz": 60,
        "type": "Super Retina XDR OLED"
      },
      "battery": {
        "capacity": "3349 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2), Wi-Fi 6, UWB",
        "primaryFeature": "48MP main, Dynamic Island"
      },
      "performance": {
        "ramGb": 6,
        "chipset": "A16 Bionic",
        "storageGb": 128,
        "benchmarkScore": null
      }
    },
    "brand": "Apple",
    "priceInr": 79900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "dimensions": {
      "widthMm": 71.6,
      "heightMm": 147.6,
      "thicknessMm": 7.8,
      "weightGrams": 171
    },
    "name": "iPhone 15",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-15-pro",
    "dimensions": {
      "heightMm": 146.6,
      "thicknessMm": 8.25,
      "weightGrams": 187,
      "widthMm": 70.6
    },
    "priceInr": 134900,
    "brand": "Apple",
    "visuals": {
      "lenses": 3,
      "backColor": "#6e6a66",
      "screenWallpaperGradient": [
        "#fda085",
        "#f6d365"
      ],
      "frameColor": "#6e6a66"
    },
    "specs": {
      "build": {
        "ip": "IP68",
        "frameMaterial": "Titanium"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 6E, LiDAR",
        "primaryFeature": "48MP main + 3x telephoto, Action button"
      },
      "battery": {
        "wiredWatts": 20,
        "capacity": "3274 mAh",
        "wirelessWatts": 15
      },
      "performance": {
        "chipset": "A17 Pro",
        "benchmarkScore": null,
        "storageGb": 128,
        "ramGb": 8
      },
      "display": {
        "refreshHz": 120,
        "peakNits": 2000,
        "type": "Super Retina XDR OLED (ProMotion)",
        "resolution": "2556x1179",
        "sizeInches": 6.1
      }
    },
    "releaseYear": 2023,
    "category": "phone",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "name": "iPhone 15 Pro",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/"
  },
  {
    "id": "iphone-14",
    "releaseYear": 2022,
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "Dual 12MP, Photonic Engine",
        "portsOrSensors": "Lightning, Wi-Fi 6, Crash Detection"
      },
      "performance": {
        "chipset": "A15 Bionic",
        "ramGb": 6,
        "benchmarkScore": null,
        "storageGb": 128
      },
      "display": {
        "type": "Super Retina XDR OLED",
        "refreshHz": 60,
        "peakNits": 1200,
        "resolution": "2532x1170",
        "sizeInches": 6.1
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum"
      },
      "battery": {
        "wiredWatts": 20,
        "wirelessWatts": 15,
        "capacity": "3279 mAh"
      }
    },
    "category": "phone",
    "brand": "Apple",
    "visuals": {
      "lenses": 2,
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "backColor": "#bda6d6",
      "frameColor": "#a8adb5"
    },
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "priceInr": 79900,
    "dimensions": {
      "widthMm": 71.5,
      "heightMm": 146.7,
      "thicknessMm": 7.8,
      "weightGrams": 172
    },
    "name": "iPhone 14",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-14-pro",
    "dimensions": {
      "thicknessMm": 7.85,
      "weightGrams": 206,
      "heightMm": 147.5,
      "widthMm": 71.5
    },
    "category": "phone",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "name": "iPhone 14 Pro",
    "visuals": {
      "backColor": "#2b2a2e",
      "frameColor": "#3d3a38",
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "lenses": 3
    },
    "brand": "Apple",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "releaseYear": 2022,
    "specs": {
      "build": {
        "ip": "IP68",
        "frameMaterial": "Stainless steel"
      },
      "battery": {
        "wirelessWatts": 15,
        "wiredWatts": 20,
        "capacity": "3200 mAh"
      },
      "performance": {
        "ramGb": 6,
        "benchmarkScore": null,
        "chipset": "A16 Bionic",
        "storageGb": 128
      },
      "display": {
        "sizeInches": 6.1,
        "resolution": "2556x1179",
        "peakNits": 2000,
        "type": "Super Retina XDR OLED (ProMotion)",
        "refreshHz": 120
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Lightning, Wi-Fi 6, LiDAR",
        "primaryFeature": "48MP main + 3x telephoto, Dynamic Island"
      }
    },
    "priceInr": 129900
  },
  {
    "id": "iphone-13",
    "name": "iPhone 13",
    "dimensions": {
      "widthMm": 71.5,
      "thicknessMm": 7.65,
      "weightGrams": 174,
      "heightMm": 146.7
    },
    "priceInr": 79900,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "specs": {
      "battery": {
        "wirelessWatts": 15,
        "capacity": "3227 mAh",
        "wiredWatts": 20
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum"
      },
      "performance": {
        "storageGb": 128,
        "ramGb": 4,
        "chipset": "A15 Bionic",
        "benchmarkScore": null
      },
      "display": {
        "refreshHz": 60,
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED",
        "resolution": "2532x1170",
        "peakNits": 1200
      },
      "connectivityAndExtras": {
        "primaryFeature": "Dual 12MP, sensor-shift stabilisation",
        "portsOrSensors": "Lightning, Wi-Fi 6, MagSafe"
      }
    },
    "brand": "Apple",
    "visuals": {
      "frameColor": "#9ea3ab",
      "backColor": "#1f2430",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ]
    },
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "category": "phone",
    "releaseYear": 2021
  },
  {
    "id": "iphone-13-pro",
    "category": "phone",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "releaseYear": 2021,
    "dimensions": {
      "thicknessMm": 7.65,
      "weightGrams": 204,
      "heightMm": 146.7,
      "widthMm": 71.5
    },
    "visuals": {
      "backColor": "#6f8aa5",
      "frameColor": "#8a97a6",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "name": "iPhone 13 Pro",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "specs": {
      "display": {
        "resolution": "2532x1170",
        "sizeInches": 6.1,
        "peakNits": 1200,
        "refreshHz": 120,
        "type": "Super Retina XDR OLED (ProMotion)"
      },
      "build": {
        "frameMaterial": "Stainless steel",
        "ip": "IP68"
      },
      "performance": {
        "storageGb": 128,
        "chipset": "A15 Bionic",
        "ramGb": 6,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3095 mAh",
        "wirelessWatts": 15,
        "wiredWatts": 20
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Lightning, Wi-Fi 6, LiDAR",
        "primaryFeature": "Triple 12MP with 3x telephoto"
      }
    },
    "priceInr": 119900,
    "brand": "Apple"
  },
  {
    "id": "google-pixel-11",
    "name": "Google Pixel 11",
    "specs": {
      "display": {
        "type": "Actua display",
        "peakNits": 3000,
        "resolution": null,
        "sizeInches": 6.3,
        "refreshHz": null
      },
      "performance": {
        "chipset": "Google Tensor G6",
        "benchmarkScore": null,
        "ramGb": null,
        "storageGb": null
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "battery": {
        "capacity": null,
        "wirelessWatts": null,
        "wiredWatts": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": null,
        "primaryFeature": null
      }
    },
    "priceInr": null,
    "dimensions": {
      "thicknessMm": null,
      "weightGrams": null,
      "heightMm": null,
      "widthMm": null
    },
    "updatedAt": "2026-12-12T08:19:39.669Z",
    "category": "phone",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#b8c3d1",
      "backColor": "#d1d5db",
      "lenses": 2
    },
    "brand": "Google",
    "sourceUrl": "https://store.google.com/in/category/phones",
    "releaseYear": 2026
  },
  {
    "id": "google-pixel-11-pro",
    "priceInr": null,
    "releaseYear": 2026,
    "specs": {
      "performance": {
        "storageGb": null,
        "benchmarkScore": null,
        "ramGb": null,
        "chipset": "Google Tensor G6"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "display": {
        "peakNits": 3600,
        "resolution": null,
        "sizeInches": 6.3,
        "type": "Super Actua display",
        "refreshHz": null
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "HiLight, up to 120x zoom",
        "portsOrSensors": null
      }
    },
    "visuals": {
      "frameColor": "#b8c3d1",
      "lenses": 3,
      "backColor": "#d1d5db",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    },
    "dimensions": {
      "widthMm": null,
      "heightMm": null,
      "thicknessMm": null,
      "weightGrams": null
    },
    "name": "Google Pixel 11 Pro",
    "brand": "Google",
    "sourceUrl": "https://store.google.com/in/category/phones",
    "updatedAt": "2026-12-12T08:19:41.781Z",
    "category": "phone"
  },
  {
    "id": "google-pixel-11-pro-fold",
    "updatedAt": "2026-12-12T08:19:42.455Z",
    "specs": {
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": null
      },
      "display": {
        "refreshHz": null,
        "type": "Super Actua and Super Actua Flex display",
        "sizeInches": 8,
        "resolution": null,
        "peakNits": 3600
      },
      "connectivityAndExtras": {
        "portsOrSensors": null,
        "primaryFeature": "HiLight"
      },
      "performance": {
        "storageGb": null,
        "ramGb": null,
        "chipset": "Google Tensor G6",
        "benchmarkScore": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "name": "Google Pixel 11 Pro Fold",
    "sourceUrl": "https://store.google.com/in/category/phones",
    "category": "phone",
    "releaseYear": 2026,
    "dimensions": {
      "thicknessMm": null,
      "weightGrams": null,
      "heightMm": null,
      "widthMm": null
    },
    "visuals": {
      "backColor": "#d1d5db",
      "frameColor": "#b8c3d1",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "priceInr": null,
    "brand": "Google"
  },
  {
    "id": "google-pixel-11-pro-xl",
    "updatedAt": "2026-12-12T08:19:43.904Z",
    "brand": "Google",
    "sourceUrl": "https://store.google.com/in/category/phones",
    "priceInr": null,
    "category": "phone",
    "dimensions": {
      "heightMm": null,
      "thicknessMm": null,
      "widthMm": null,
      "weightGrams": null
    },
    "visuals": {
      "frameColor": "#b8c3d1",
      "backColor": "#d1d5db",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "name": "Google Pixel 11 Pro XL",
    "specs": {
      "display": {
        "type": "Super Actua display",
        "resolution": null,
        "sizeInches": 6.8,
        "peakNits": 3600,
        "refreshHz": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "performance": {
        "storageGb": null,
        "chipset": "Google Tensor G6",
        "benchmarkScore": null,
        "ramGb": null
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": null,
        "primaryFeature": "HiLight, up to 120x zoom"
      }
    },
    "releaseYear": 2026
  },
  {
    "id": "oppo-a6-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A6 5G",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 216
    },
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 1125
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-a6-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A6 Pro 5G",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 216
    },
    "visuals": {
      "frameColor": "#705849",
      "backColor": "#705849",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 1125
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-a6c",
    "category": "phone",
    "brand": "Oppo",
    "name": "A6c",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 166.5,
      "widthMm": 78.2,
      "thicknessMm": 9,
      "weightGrams": 215
    },
    "visuals": {
      "frameColor": "#705849",
      "backColor": "#705849",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 900
      },
      "performance": {
        "chipset": "UNISOC T7250",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 15,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP camera, 5MP front, 15W charging, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.2, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6c/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-a6s-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A6s 5G",
    "releaseYear": 2026,
    "priceInr": 18999,
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 212
    },
    "visuals": {
      "frameColor": "#8a7ca8",
      "backColor": "#8a7ca8",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 1125
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 5MP front, 45W SUPERVOOC, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6s-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-f33-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F33 5G",
    "releaseYear": 2026,
    "priceInr": 31999,
    "dimensions": {
      "heightMm": 158.2,
      "widthMm": 75,
      "thicknessMm": 8,
      "weightGrams": 189
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.57,
        "type": "AMOLED",
        "resolution": "2372x1080",
        "refreshHz": 120,
        "peakNits": 1400
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6360 MAX",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f33-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-f33-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F33 Pro 5G",
    "releaseYear": 2026,
    "priceInr": 37999,
    "dimensions": {
      "heightMm": 158.4,
      "widthMm": 75.2,
      "thicknessMm": 8.3,
      "weightGrams": 194
    },
    "visuals": {
      "frameColor": "#5b6472",
      "backColor": "#5b6472",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.57,
        "type": "AMOLED",
        "resolution": "2372x1080",
        "refreshHz": 120,
        "peakNits": 1400
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6360 MAX",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 50MP front, 80W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f33-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-f35-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F35 5G",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 159.1,
      "widthMm": 75.8,
      "thicknessMm": 8.8,
      "weightGrams": 205
    },
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.57,
        "type": "AMOLED flexible screen",
        "resolution": "2372x1080",
        "refreshHz": 120,
        "peakNits": 1400
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6360 MAX",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "8000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 50MP front, 80W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f35-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-f35-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F35 Pro 5G",
    "releaseYear": 2026,
    "priceInr": 45999,
    "dimensions": {
      "heightMm": 162.6,
      "widthMm": 77.6,
      "thicknessMm": 8.4,
      "weightGrams": 210
    },
    "visuals": {
      "frameColor": "#705849",
      "backColor": "#705849",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.78,
        "type": "AMOLED flexible screen",
        "resolution": "2772x1272",
        "refreshHz": 144,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7360 MAX",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "8000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 50MP front, 80W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69K"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f35-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-find-x10",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find X10",
    "releaseYear": 2026,
    "priceInr": 139999,
    "dimensions": {
      "heightMm": 156.5,
      "widthMm": 74.3,
      "thicknessMm": 8.4,
      "weightGrams": 216
    },
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "AMOLED flexible screen",
        "resolution": "2768x1272",
        "refreshHz": 144,
        "peakNits": 2000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9600M",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "8000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v6.2, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x10/specs/",
    "updatedAt": "2026-12-12T17:01:40.083Z"
  },
  {
    "id": "oppo-find-x10-pro-max",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find X10 Pro Max",
    "releaseYear": 2026,
    "priceInr": 199999,
    "dimensions": {
      "heightMm": 161.3,
      "widthMm": 76.6,
      "thicknessMm": 8.4,
      "weightGrams": 233
    },
    "visuals": {
      "frameColor": "#6e737c",
      "backColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.78,
        "type": "AMOLED flexible screen",
        "resolution": "2772x1272",
        "refreshHz": 144,
        "peakNits": 2000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9600 Pro",
        "ramGb": 12,
        "storageGb": 512,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "8000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v6.2, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x10-pro-max/specs/",
    "updatedAt": "2026-12-12T17:01:40.083Z"
  },
  {
    "id": "oppo-find-x9-ultra",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find X9 Ultra",
    "releaseYear": 2026,
    "priceInr": 169999,
    "dimensions": {
      "heightMm": 163.2,
      "widthMm": 77,
      "thicknessMm": 8.7,
      "weightGrams": 235
    },
    "visuals": {
      "frameColor": "#d97b48",
      "backColor": "#d97b48",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.82,
        "type": "AMOLED",
        "resolution": "3168x1440",
        "refreshHz": 144,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "Snapdragon 8 Elite Gen 5 Mobile Platform",
        "ramGb": 12,
        "storageGb": 512,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7050 mAh",
        "wiredWatts": 100,
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP camera, 50MP front, 100W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v6.0, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x9-ultra/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-find-x9s",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find X9s",
    "releaseYear": 2026,
    "priceInr": 79999,
    "dimensions": {
      "heightMm": 157,
      "widthMm": 73.9,
      "thicknessMm": 8,
      "weightGrams": 202
    },
    "visuals": {
      "frameColor": "#5b6472",
      "backColor": "#5b6472",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "AMOLED",
        "resolution": "2760x1256",
        "refreshHz": 120,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9500s",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7025 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v6.1, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x9s/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-k14-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K14 5G",
    "releaseYear": 2026,
    "priceInr": 17999,
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 216
    },
    "visuals": {
      "frameColor": "#7aa6d6",
      "backColor": "#7aa6d6",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 1125
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k14-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-k14-lite",
    "category": "phone",
    "brand": "Oppo",
    "name": "K14 Lite",
    "releaseYear": 2026,
    "priceInr": 16999,
    "dimensions": {
      "heightMm": 166.5,
      "widthMm": 78.2,
      "thicknessMm": 9,
      "weightGrams": 215
    },
    "visuals": {
      "frameColor": "#705849",
      "backColor": "#705849",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 900
      },
      "performance": {
        "chipset": "UNISOC T7250",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 15,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP camera, 5MP front, 15W charging, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.2, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k14-lite/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-k14-plus-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K14 Plus 5G",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 162.6,
      "widthMm": 77.6,
      "thicknessMm": 8.4,
      "weightGrams": 207
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.78,
        "type": "AMOLED flexible screen",
        "resolution": "2772x1272",
        "refreshHz": 144,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7360 MAX",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "8000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 45W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k14-plus-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-k14x-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K14x 5G",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 212
    },
    "visuals": {
      "frameColor": "#8a7ca8",
      "backColor": "#8a7ca8",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 1125
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 5MP front, 45W SUPERVOOC, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k14x-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-reno15-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno15 5G",
    "releaseYear": 2026,
    "priceInr": 45999,
    "dimensions": {
      "heightMm": 158,
      "widthMm": 74.8,
      "thicknessMm": 7.8,
      "weightGrams": 197
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "Corning® Gorilla® GG7i Glass+AMOLED",
        "resolution": "2760x1256",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 7 Gen 4 Mobile Platform",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno15/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-reno15-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno15 Pro 5G",
    "releaseYear": 2026,
    "priceInr": 67999,
    "dimensions": {
      "heightMm": 161.3,
      "widthMm": 76.5,
      "thicknessMm": 7.7,
      "weightGrams": 205
    },
    "visuals": {
      "frameColor": "#d6b67b",
      "backColor": "#d6b67b",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.78,
        "type": "Corning® Gorilla® Glass+AMOLED",
        "resolution": "2772x1272",
        "refreshHz": 120,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8450",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno15-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-reno15-pro-mini-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno15 Pro Mini 5G",
    "releaseYear": 2026,
    "priceInr": 59999,
    "dimensions": {
      "heightMm": 151.2,
      "widthMm": 72.4,
      "thicknessMm": 8,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.32,
        "type": "Corning® Gorilla® Glass 7i+AMOLED",
        "resolution": "2640x1216",
        "refreshHz": 120,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8450",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6200 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno15-pro-mini/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-reno15c-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno15c 5G",
    "releaseYear": 2026,
    "priceInr": 34999,
    "dimensions": {
      "heightMm": 158.2,
      "widthMm": 74.9,
      "thicknessMm": 8.1,
      "weightGrams": 195
    },
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.57,
        "type": "Corning® Gorilla® Glass+AMOLED",
        "resolution": "2372x1080",
        "refreshHz": 120,
        "peakNits": 1400
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 6 Gen 1 Mobile Platform",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.1, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno15c/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-reno16-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno16 5G",
    "releaseYear": 2026,
    "priceInr": 65999,
    "dimensions": {
      "heightMm": 151.2,
      "widthMm": 72.4,
      "thicknessMm": 8.2,
      "weightGrams": 193
    },
    "visuals": {
      "frameColor": "#8a7ca8",
      "backColor": "#8a7ca8",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.32,
        "type": "Crystal Guard+AMOLED",
        "resolution": "2640x1216",
        "refreshHz": 120,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 7 Gen 4 Mobile Platform",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6700 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno16/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-reno16c-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno16c 5G",
    "releaseYear": 2026,
    "priceInr": 52999,
    "dimensions": {
      "heightMm": 158.2,
      "widthMm": 74.9,
      "thicknessMm": 8.6,
      "weightGrams": 197
    },
    "visuals": {
      "frameColor": "#8a7ca8",
      "backColor": "#8a7ca8",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.57,
        "type": "Crystal Guard+AMOLED",
        "resolution": "2372x1080",
        "refreshHz": 120,
        "peakNits": 1400
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7300-Energy",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno16-c/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-a5-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A5 5G",
    "releaseYear": 2025,
    "priceInr": 15499,
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76.2,
      "thicknessMm": 7.9,
      "weightGrams": 194
    },
    "visuals": {
      "frameColor": "#6a9e8b",
      "backColor": "#6a9e8b",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP65",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP65"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a5-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.073Z"
  },
  {
    "id": "oppo-a5-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A5 Pro 5G",
    "releaseYear": 2025,
    "priceInr": 17999,
    "dimensions": {
      "heightMm": 164.8,
      "widthMm": 75.5,
      "thicknessMm": 7.8,
      "weightGrams": 194
    },
    "visuals": {
      "frameColor": "#7aa6d6",
      "backColor": "#7aa6d6",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5800 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a5-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.073Z"
  },
  {
    "id": "oppo-a5x",
    "category": "phone",
    "brand": "Oppo",
    "name": "A5x",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76.2,
      "thicknessMm": 8,
      "weightGrams": 193
    },
    "visuals": {
      "frameColor": "#2c4670",
      "backColor": "#2c4670",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 90,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "Snapdragon 6s 4G Gen 1 Mobile Platform",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "32MP camera, 5MP front, 45W SUPERVOOC, IP65",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.0, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP65"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a5x/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-a5x-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A5x 5G",
    "releaseYear": 2025,
    "priceInr": 13999,
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76.2,
      "thicknessMm": 8,
      "weightGrams": 194
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "32MP camera, 5MP front, 45W SUPERVOOC, IP65",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP65"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a5x-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.074Z"
  },
  {
    "id": "oppo-a6x",
    "category": "phone",
    "brand": "Oppo",
    "name": "A6x",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 210
    },
    "visuals": {
      "frameColor": "#6a9e8b",
      "backColor": "#6a9e8b",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 1125
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon685 Mobile Platform",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP dual camera, 5MP front, IP64",
        "portsOrSensors": "Wi-Fi 5, Bluetooth v5.0, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6x/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-a6x-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A6x 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 212
    },
    "visuals": {
      "frameColor": "#6a9e8b",
      "backColor": "#6a9e8b",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.75,
        "type": "LCD",
        "resolution": "1570x720",
        "refreshHz": 120,
        "peakNits": 1125
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP camera, 5MP front, 45W SUPERVOOC, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6x-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-f29-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F29 5G",
    "releaseYear": 2025,
    "priceInr": 23999,
    "dimensions": {
      "heightMm": 161.6,
      "widthMm": 74.5,
      "thicknessMm": 7.7,
      "weightGrams": 185
    },
    "visuals": {
      "frameColor": "#7aa6d6",
      "backColor": "#7aa6d6",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "AMOLED",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 6 Gen 1",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 45W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.1, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f29-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.076Z"
  },
  {
    "id": "oppo-f29-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F29 Pro 5G",
    "releaseYear": 2025,
    "priceInr": 27999,
    "dimensions": {
      "heightMm": 161.5,
      "widthMm": 74.9,
      "thicknessMm": 7.6,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "AMOLED",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7300-Energy",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f29-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.076Z"
  },
  {
    "id": "oppo-f31-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F31 5G",
    "releaseYear": 2025,
    "priceInr": 22999,
    "dimensions": {
      "heightMm": 158.2,
      "widthMm": 75,
      "thicknessMm": 8,
      "weightGrams": 185
    },
    "visuals": {
      "frameColor": "#2c4670",
      "backColor": "#2c4670",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.57,
        "type": "AGC DT-Star D+",
        "resolution": "2372x1080",
        "refreshHz": 120,
        "peakNits": 1400
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f31-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-f31-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F31 Pro 5G",
    "releaseYear": 2025,
    "priceInr": 26999,
    "dimensions": {
      "heightMm": 158.2,
      "widthMm": 75,
      "thicknessMm": 8,
      "weightGrams": 191
    },
    "visuals": {
      "frameColor": "#6e737c",
      "backColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.57,
        "type": "AMOLED",
        "resolution": "2372x1080",
        "refreshHz": 120,
        "peakNits": 1400
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7300-Energy",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f31-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-f31-pro-plus-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F31 Pro+ 5G",
    "releaseYear": 2025,
    "priceInr": 32999,
    "dimensions": {
      "heightMm": 163.1,
      "widthMm": 77.6,
      "thicknessMm": 7.7,
      "weightGrams": 195
    },
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.8,
        "type": "AMOLED (BOE Q10)",
        "resolution": "2800x1280",
        "refreshHz": 120,
        "peakNits": 1600
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 7 Gen 3 CPU @2.63GHz",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.2, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f31-pro-plus-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-find-x9",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find X9",
    "releaseYear": 2025,
    "priceInr": 74999,
    "dimensions": {
      "heightMm": 157,
      "widthMm": 73.9,
      "thicknessMm": 8,
      "weightGrams": 203
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "AMOLED",
        "resolution": "2760x1256",
        "refreshHz": 120,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9500",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7025 mAh",
        "wiredWatts": 80,
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 7, Bluetooth v6.0, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x9/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-find-x9-pro",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find X9 Pro",
    "releaseYear": 2025,
    "priceInr": 109999,
    "dimensions": {
      "heightMm": 161.3,
      "widthMm": 76.5,
      "thicknessMm": 8.3,
      "weightGrams": 224
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.78,
        "type": "AMOLED",
        "resolution": "2772x1272",
        "refreshHz": 120,
        "peakNits": 1800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9500",
        "ramGb": 16,
        "storageGb": 512,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7500 mAh",
        "wiredWatts": 80,
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 7, Bluetooth v6.0, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x9-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-k13-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K13 5G",
    "releaseYear": 2025,
    "priceInr": 17999,
    "dimensions": {
      "heightMm": 163.2,
      "widthMm": 76.1,
      "thicknessMm": 8.5,
      "weightGrams": 208
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "Rigid AMOLED",
        "resolution": "2400x1080",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 6 Gen 4",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP65",
        "portsOrSensors": "USB-C, Wi-Fi 2, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP65"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k13-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-k13-turbo-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K13 Turbo 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 162.8,
      "widthMm": 77.2,
      "thicknessMm": 8.3,
      "weightGrams": 207
    },
    "visuals": {
      "frameColor": "#5b6472",
      "backColor": "#5b6472",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.8,
        "type": "DT-Star D+, AMOLED (BOE B23)",
        "resolution": "2800x1280",
        "refreshHz": 120,
        "peakNits": 1600
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8450",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP66",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP66"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k13-turbo/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-k13-turbo-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K13 Turbo Pro 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 162.8,
      "widthMm": 77.2,
      "thicknessMm": 8.3,
      "weightGrams": 208
    },
    "visuals": {
      "frameColor": "#5b6472",
      "backColor": "#5b6472",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.8,
        "type": "DT-Star D+, AMOLED (BOE B23)",
        "resolution": "2800x1280",
        "refreshHz": 120,
        "peakNits": 1600
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 8s Gen 4 Mobile Platform",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP66",
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP66"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k13-turbo-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-k13x-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K13x 5G",
    "releaseYear": 2025,
    "priceInr": 11999,
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76.2,
      "thicknessMm": 7.9,
      "weightGrams": 194
    },
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP65",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP65"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k13x-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-reno13-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno13 5G",
    "releaseYear": 2025,
    "priceInr": 37999,
    "dimensions": {
      "heightMm": 157.9,
      "widthMm": 74.7,
      "thicknessMm": 7.2,
      "weightGrams": 181
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "AMOLED",
        "resolution": "2760x1256",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8350",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5600 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno13/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-reno13-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno13 Pro 5G",
    "releaseYear": 2025,
    "priceInr": 49999,
    "dimensions": {
      "heightMm": 162.7,
      "widthMm": 76.6,
      "thicknessMm": 7.6,
      "weightGrams": 195
    },
    "visuals": {
      "frameColor": "#6e737c",
      "backColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.83,
        "type": "AMOLED",
        "resolution": "2800x1272",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8350",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5800 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 2, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno13-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-reno14-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno14 5G",
    "releaseYear": 2025,
    "priceInr": 37999,
    "dimensions": {
      "heightMm": 157.9,
      "widthMm": 74.7,
      "thicknessMm": 7.4,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "AMOLED",
        "resolution": "2760x1256",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8350",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno14/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-reno14-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno14 Pro 5G",
    "releaseYear": 2025,
    "priceInr": 49999,
    "dimensions": {
      "heightMm": 163.3,
      "widthMm": 76.9,
      "thicknessMm": 7.5,
      "weightGrams": 201
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.83,
        "type": "AMOLED",
        "resolution": "2800x1272",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8450",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6200 mAh",
        "wiredWatts": 80,
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno14-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-a3-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A3 5G",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76,
      "thicknessMm": 7.7,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#2c4670",
      "backColor": "#2c4670",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5100 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP camera, 5MP front, 45W SUPERVOOC, IP54",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a3-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.072Z"
  },
  {
    "id": "oppo-a3-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A3 Pro 5G",
    "releaseYear": 2024,
    "priceInr": 17999,
    "dimensions": {
      "heightMm": 165.8,
      "widthMm": 76.1,
      "thicknessMm": 7.7,
      "weightGrams": 186
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5100 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a3-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.072Z"
  },
  {
    "id": "oppo-a3x",
    "category": "phone",
    "brand": "Oppo",
    "name": "A3x",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 165.8,
      "widthMm": 76.1,
      "thicknessMm": 7.7,
      "weightGrams": 186
    },
    "visuals": {
      "frameColor": "#a82c38",
      "backColor": "#a82c38",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 90,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 6s 4G Gen1",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5100 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "8MP camera, 5MP front, IP54",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a3x/specs/",
    "updatedAt": "2026-12-12T17:01:40.073Z"
  },
  {
    "id": "oppo-a3x-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A3x 5G",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76,
      "thicknessMm": 7.7,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5100 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "8MP camera, 5MP front, 45W SUPERVOOC, IP54",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a3x-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.072Z"
  },
  {
    "id": "oppo-f27-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F27 5G",
    "releaseYear": 2024,
    "priceInr": 22999,
    "dimensions": {
      "heightMm": 163.1,
      "widthMm": 75.8,
      "thicknessMm": 7.8,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#6a9e8b",
      "backColor": "#6a9e8b",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "Flat OLED",
        "resolution": "2400x1080",
        "refreshHz": 120,
        "peakNits": 2100
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 32MP front, 45W SUPERVOOC, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f27-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.076Z"
  },
  {
    "id": "oppo-f27-pro-plus-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F27 Pro+ 5G",
    "releaseYear": 2024,
    "priceInr": 27999,
    "dimensions": {
      "heightMm": 162.7,
      "widthMm": 74.3,
      "thicknessMm": 7.9,
      "weightGrams": 177
    },
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "3D Curved AMOLED Screen",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 950
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7050",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 67,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "64MP dual camera, 8MP front, 67W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f27-pro-plus-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.076Z"
  },
  {
    "id": "oppo-find-x8",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find X8",
    "releaseYear": 2024,
    "priceInr": 69999,
    "dimensions": {
      "heightMm": 157.4,
      "widthMm": 74.3,
      "thicknessMm": 7.9,
      "weightGrams": 193
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "AMOLED",
        "resolution": "2760x1256",
        "refreshHz": 120,
        "peakNits": 4500
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9400",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5630 mAh",
        "wiredWatts": 80,
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 6, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x8/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-find-x8-pro",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find X8 Pro",
    "releaseYear": 2024,
    "priceInr": 99999,
    "dimensions": {
      "heightMm": 162.3,
      "widthMm": 76.7,
      "thicknessMm": 8.2,
      "weightGrams": 215
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.78,
        "type": "AMOLED",
        "resolution": "2780x1264",
        "refreshHz": 120,
        "peakNits": 4500
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9400",
        "ramGb": 16,
        "storageGb": 512,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5910 mAh",
        "wiredWatts": 80,
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 7, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x8-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.077Z"
  },
  {
    "id": "oppo-k12x-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K12x 5G",
    "releaseYear": 2024,
    "priceInr": 12999,
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76,
      "thicknessMm": 7.7,
      "weightGrams": 186
    },
    "visuals": {
      "frameColor": "#8a7ca8",
      "backColor": "#8a7ca8",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.67,
        "type": "LCD",
        "resolution": "1604x720",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5100 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "32MP dual camera, 8MP front, 45W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k12x-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-reno11-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno11 5G",
    "releaseYear": 2024,
    "priceInr": 29999,
    "dimensions": {
      "heightMm": 162.4,
      "widthMm": 74.3,
      "thicknessMm": 7.9,
      "weightGrams": 182
    },
    "visuals": {
      "frameColor": "#6a9e8b",
      "backColor": "#6a9e8b",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "3D flexible AMOLED",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7050",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 67,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 67W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno11/specs/",
    "updatedAt": "2026-12-12T17:01:40.083Z"
  },
  {
    "id": "oppo-reno11-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno11 Pro 5G",
    "releaseYear": 2024,
    "priceInr": 39999,
    "dimensions": {
      "heightMm": 162.4,
      "widthMm": 74.1,
      "thicknessMm": 7.6,
      "weightGrams": 181
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "AMOLED curved screen",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 950
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8200",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4600 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno11-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.083Z"
  },
  {
    "id": "oppo-reno12-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno12 5G",
    "releaseYear": 2024,
    "priceInr": 32999,
    "dimensions": {
      "heightMm": 161.4,
      "widthMm": 74.1,
      "thicknessMm": 7.6,
      "weightGrams": 177
    },
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "3D Flexible AMOLED with two curved edges of equal height",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 600
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7300-Energy",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno12/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-reno12-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno12 Pro 5G",
    "releaseYear": 2024,
    "priceInr": 36999,
    "dimensions": {
      "heightMm": 161.4,
      "widthMm": 74.8,
      "thicknessMm": 7.4,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#705849",
      "backColor": "#705849",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Flexible AMOLED with four curved sides of equal height",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 600
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7300-Energy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno12-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-a18",
    "category": "phone",
    "brand": "Oppo",
    "name": "A18",
    "releaseYear": 2023,
    "priceInr": null,
    "dimensions": {
      "heightMm": 163.7,
      "widthMm": 75,
      "thicknessMm": 8.16,
      "weightGrams": 188
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.56,
        "type": "LCD",
        "resolution": "1612x720",
        "refreshHz": 60,
        "peakNits": 720
      },
      "performance": {
        "chipset": "MediaTek Helio G85",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "8MP dual camera, 5MP front, IP5X",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP5X"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a18/specs/",
    "updatedAt": "2026-12-12T17:01:40.069Z"
  },
  {
    "id": "oppo-a78",
    "category": "phone",
    "brand": "Oppo",
    "name": "A78",
    "releaseYear": 2023,
    "priceInr": 17499,
    "dimensions": {
      "heightMm": 160,
      "widthMm": 73.2,
      "thicknessMm": 7.93,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.43,
        "type": "AMOLED",
        "resolution": "2400x1080",
        "refreshHz": 90,
        "peakNits": 430
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 680",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 67,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 67W SUPERVOOC, IP54",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a78/specs/",
    "updatedAt": "2026-12-12T17:01:40.075Z"
  },
  {
    "id": "oppo-a79-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "A79 5G",
    "releaseYear": 2023,
    "priceInr": 19999,
    "dimensions": {
      "heightMm": 165.6,
      "widthMm": 76,
      "thicknessMm": 7.99,
      "weightGrams": 193
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.72,
        "type": "LCD (LTPS)",
        "resolution": "2400x1080",
        "refreshHz": 60,
        "peakNits": 680
      },
      "performance": {
        "chipset": "MT6833",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 33W SUPERVOOC, IPX4",
        "portsOrSensors": "USB-C, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IPX4"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a79-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.075Z"
  },
  {
    "id": "oppo-find-n2-flip",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find N2 Flip",
    "releaseYear": 2023,
    "priceInr": 89999,
    "dimensions": {
      "heightMm": 166.2,
      "widthMm": 75.2,
      "thicknessMm": 7.45,
      "weightGrams": 191
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.8,
        "type": "AMOLED",
        "resolution": "2520x1080",
        "refreshHz": 120,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Dimensity 9000+",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4300 mAh",
        "wiredWatts": 44,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 32MP front, 44W SUPERVOOC",
        "portsOrSensors": "USB-C, Bluetooth v5.3, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-n/find-n2-flip/specs/",
    "updatedAt": "2026-12-12T17:01:40.077Z"
  },
  {
    "id": "oppo-find-n3-flip",
    "category": "phone",
    "brand": "Oppo",
    "name": "Find N3 Flip",
    "releaseYear": 2023,
    "priceInr": 94999,
    "dimensions": {
      "heightMm": 166.4,
      "widthMm": 75.8,
      "thicknessMm": 7.8,
      "weightGrams": 198
    },
    "visuals": {
      "frameColor": "#d6b67b",
      "backColor": "#d6b67b",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.8,
        "type": "AMOLED",
        "resolution": "2520x1080",
        "refreshHz": 120,
        "peakNits": 500
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9200",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4300 mAh",
        "wiredWatts": 44,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 44W SUPERVOOC",
        "portsOrSensors": "USB-C, Bluetooth v5.3, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-n/find-n3-flip/specs/",
    "updatedAt": "2026-12-12T17:01:40.077Z"
  },
  {
    "id": "oppo-reno10-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno10 5G",
    "releaseYear": 2023,
    "priceInr": 32999,
    "dimensions": {
      "heightMm": 162.4,
      "widthMm": 74.2,
      "thicknessMm": 7.9,
      "weightGrams": 185
    },
    "visuals": {
      "frameColor": "#6e737c",
      "backColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "3D AMOLED",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 500
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7050",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 67,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "64MP triple camera, 32MP front, 67W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno10/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-reno10-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno10 Pro 5G",
    "releaseYear": 2023,
    "priceInr": 39999,
    "dimensions": {
      "heightMm": 162.3,
      "widthMm": 74.2,
      "thicknessMm": 7.9,
      "weightGrams": 185
    },
    "visuals": {
      "frameColor": "#6e737c",
      "backColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "3D AMOLED",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 778G (SDM778G)",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4600 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.2, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno10-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-reno10-pro-plus-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno10 Pro+ 5G",
    "releaseYear": 2023,
    "priceInr": 54999,
    "dimensions": {
      "heightMm": 162.9,
      "widthMm": 74,
      "thicknessMm": 8.28,
      "weightGrams": 194
    },
    "visuals": {
      "frameColor": "#6e737c",
      "backColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.74,
        "type": "3D AMOLED",
        "resolution": "2772x1240",
        "refreshHz": 120,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Snapdragon 8+ Gen 1 Mobile Platform",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4700 mAh",
        "wiredWatts": 100,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 100W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno10-pro-plus/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-reno8-t-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno8 T 5G",
    "releaseYear": 2023,
    "priceInr": 29999,
    "dimensions": {
      "heightMm": 162.3,
      "widthMm": 74.3,
      "thicknessMm": 7.7,
      "weightGrams": 171
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "3D flexible OLED",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 500
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 695 (SDM 695)",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4800 mAh",
        "wiredWatts": 67,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "108MP triple camera, 32MP front, 67W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.1, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno8-t-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-a16e",
    "category": "phone",
    "brand": "Oppo",
    "name": "A16e",
    "releaseYear": 2022,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164,
      "widthMm": 75.4,
      "thicknessMm": 7.85,
      "weightGrams": 175
    },
    "visuals": {
      "frameColor": "#eceff4",
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 1
    },
    "specs": {
      "display": {
        "sizeInches": 6.52,
        "type": ": LCD",
        "resolution": "1600x720",
        "refreshHz": 60,
        "peakNits": 480
      },
      "performance": {
        "chipset": "P22",
        "ramGb": 3,
        "storageGb": 32,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4230 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP camera, 5MP front, IPX4",
        "portsOrSensors": "Wi-Fi 2, Bluetooth v5.0, 3.5mm jack"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IPX4"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a16e/specs/",
    "updatedAt": "2026-12-12T17:01:40.069Z"
  },
  {
    "id": "oppo-a57",
    "category": "phone",
    "brand": "Oppo",
    "name": "A57",
    "releaseYear": 2022,
    "priceInr": null,
    "dimensions": {
      "heightMm": 163.74,
      "widthMm": 75.03,
      "thicknessMm": 7.99,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.56,
        "type": "LCD (a-Si)",
        "resolution": "1612x720",
        "refreshHz": 60,
        "peakNits": 600
      },
      "performance": {
        "chipset": "MediaTek Helio G35",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP dual camera, 8MP front, 33W SUPERVOOC, IP5X",
        "portsOrSensors": "USB-C, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP5X"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a57/specs/",
    "updatedAt": "2026-12-12T17:01:40.073Z"
  },
  {
    "id": "oppo-a76",
    "category": "phone",
    "brand": "Oppo",
    "name": "A76",
    "releaseYear": 2022,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 75.7,
      "thicknessMm": 8.4,
      "weightGrams": 189
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.56,
        "type": "LCD (A-Si)",
        "resolution": "1612x720",
        "refreshHz": 90,
        "peakNits": 480
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 680",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP dual camera, 8MP front, 33W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, NFC, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a76/specs/",
    "updatedAt": "2026-12-12T17:01:40.075Z"
  },
  {
    "id": "oppo-a77s",
    "category": "phone",
    "brand": "Oppo",
    "name": "A77s",
    "releaseYear": 2022,
    "priceInr": 17999,
    "dimensions": {
      "heightMm": 163.74,
      "widthMm": 75.03,
      "thicknessMm": 7.99,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#d97b48",
      "backColor": "#d97b48",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.56,
        "type": "LCD (a-Si)",
        "resolution": "1612x720",
        "refreshHz": 90,
        "peakNits": 600
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 680",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 33W SUPERVOOC, IP5X",
        "portsOrSensors": "USB-C, Bluetooth v5.0, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": "Fiberglass leather",
        "ip": "IP5X"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a77s/specs/",
    "updatedAt": "2026-12-12T17:01:40.075Z"
  },
  {
    "id": "oppo-a96",
    "category": "phone",
    "brand": "Oppo",
    "name": "A96",
    "releaseYear": 2022,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 75.7,
      "thicknessMm": 8.5,
      "weightGrams": 191
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "LCD (LTPS)",
        "resolution": "2412x1080",
        "refreshHz": 90,
        "peakNits": 480
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 680",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 33W SUPERVOOC, IP5X",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP5X"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a96/specs/",
    "updatedAt": "2026-12-12T17:01:40.075Z"
  },
  {
    "id": "oppo-f21-pro",
    "category": "phone",
    "brand": "Oppo",
    "name": "F21 Pro",
    "releaseYear": 2022,
    "priceInr": 22999,
    "dimensions": {
      "heightMm": 159.9,
      "widthMm": 73.2,
      "thicknessMm": 7.5,
      "weightGrams": 175
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.43,
        "type": "AMOLED",
        "resolution": "2400x1080",
        "refreshHz": 90,
        "peakNits": 430
      },
      "performance": {
        "chipset": "Snapdragon 680",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "64MP triple camera, 32MP front, 33W SUPERVOOC, IPX4",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.1, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Fiberglass leather",
        "ip": "IPX4"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f21-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.076Z"
  },
  {
    "id": "oppo-f21-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F21 Pro 5G",
    "releaseYear": 2022,
    "priceInr": 26999,
    "dimensions": {
      "heightMm": 159.9,
      "widthMm": 73.2,
      "thicknessMm": 7.5,
      "weightGrams": 173
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.43,
        "type": "AMOLED",
        "resolution": "2400x1080",
        "refreshHz": 60,
        "peakNits": 430
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 695 (SDM695)",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "64MP triple camera, 16MP front, 33W SUPERVOOC, IPX4",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.1, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IPX4"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f21-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.076Z"
  },
  {
    "id": "oppo-k10",
    "category": "phone",
    "brand": "Oppo",
    "name": "K10",
    "releaseYear": 2022,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 75.7,
      "thicknessMm": 8.4,
      "weightGrams": 189
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.59,
        "type": "LCD (LTPS)",
        "resolution": "2412x1080",
        "refreshHz": 90,
        "peakNits": 480
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 680",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 16MP front, 33W SUPERVOOC, IP5X",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP5X"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k10/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-k10-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "K10 5G",
    "releaseYear": 2022,
    "priceInr": 17499,
    "dimensions": {
      "heightMm": 163.8,
      "widthMm": 75.1,
      "thicknessMm": 7.99,
      "weightGrams": 190
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.56,
        "type": "LCD(A-Si)",
        "resolution": "1612x720",
        "refreshHz": 90,
        "peakNits": 480
      },
      "performance": {
        "chipset": "MediaTek Dimensity 810",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 33,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP dual camera, 8MP front, 33W SUPERVOOC, IPX4",
        "portsOrSensors": "USB-C, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IPX4"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k10-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-reno7-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno7 5G",
    "releaseYear": 2022,
    "priceInr": 28999,
    "dimensions": {
      "heightMm": 160.6,
      "widthMm": 73.2,
      "thicknessMm": 7.8,
      "weightGrams": 173
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.4,
        "type": "Rigid LTPS AMOLED",
        "resolution": "2400x1080",
        "refreshHz": 90,
        "peakNits": 430
      },
      "performance": {
        "chipset": "MediaTek Dimensity 900",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 65,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "32MP front, 65W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.2, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno7-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-reno7-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno7 Pro 5G",
    "releaseYear": 2022,
    "priceInr": 39999,
    "dimensions": {
      "heightMm": 158.2,
      "widthMm": 73.2,
      "thicknessMm": 7.5,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.54,
        "type": "Soft AMOLED",
        "resolution": "2400x1080",
        "refreshHz": 90,
        "peakNits": 500
      },
      "performance": {
        "chipset": "MediaTek Dimensity 1200-MAX",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 65,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 65W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.2, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno7-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-reno8-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno8 5G",
    "releaseYear": 2022,
    "priceInr": 29999,
    "dimensions": {
      "heightMm": 160,
      "widthMm": 73.4,
      "thicknessMm": 7.67,
      "weightGrams": 179
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.4,
        "type": "AMOLED",
        "resolution": "2400x1080",
        "refreshHz": 90,
        "peakNits": 800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 1300",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno8-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-reno8-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "Reno8 Pro 5G",
    "releaseYear": 2022,
    "priceInr": 45999,
    "dimensions": {
      "heightMm": 161.2,
      "widthMm": 74.2,
      "thicknessMm": 7.34,
      "weightGrams": 183
    },
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Flexible AMOLED",
        "resolution": "2412x1080",
        "refreshHz": 120,
        "peakNits": 950
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8100-MAX",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno8-pro-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "galaxy-a07-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A07 5G",
    "releaseYear": 2026,
    "priceInr": 22999,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 8.2,
      "weightGrams": 199
    },
    "visuals": {
      "frameColor": "#4a4f59",
      "backColor": "#4a4f59",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": 120,
        "peakNits": 800
      },
      "performance": {
        "chipset": null,
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 120Hz display, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a07-5g-black-128gb-sm-a076bzkbins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a08-lte",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A08 LTE",
    "releaseYear": 2026,
    "priceInr": 18499,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 8,
      "weightGrams": 197
    },
    "visuals": {
      "frameColor": "#041e42",
      "backColor": "#041e42",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Helio G99+",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a08-dark-blue-64gb-sm-a085fdbdins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a27-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A27 5G",
    "releaseYear": 2026,
    "priceInr": 28999,
    "dimensions": {
      "heightMm": 162.4,
      "widthMm": 78.2,
      "thicknessMm": 7.8,
      "weightGrams": 200
    },
    "visuals": {
      "frameColor": "#3e4043",
      "backColor": "#3e4043",
      "screenWallpaperGradient": [
        "#f093fb",
        "#f5576c"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 6 Gen 3",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 120Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.1, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a27-5g-black-128gb-sm-a276bzkdins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a37-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A37 5G",
    "releaseYear": 2026,
    "priceInr": 48999,
    "dimensions": {
      "heightMm": 162.9,
      "widthMm": 78.2,
      "thicknessMm": 7.4,
      "weightGrams": 196
    },
    "visuals": {
      "frameColor": "#525257",
      "backColor": "#525257",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 1480",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 8MP + 5MP triple camera, Awesome Intelligence",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": "Plastic",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a37-5g-awesome-charcoal-128gb-sm-a376ezadins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a57-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A57 5G",
    "releaseYear": 2026,
    "priceInr": 63999,
    "dimensions": {
      "heightMm": 161.5,
      "widthMm": 76.8,
      "thicknessMm": 6.9,
      "weightGrams": 179
    },
    "visuals": {
      "frameColor": "#c8d8eb",
      "backColor": "#c8d8eb",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED Plus",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 1680",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 5MP triple camera, 6.9mm slim, Awesome Intelligence",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6E, Bluetooth v6.0, Fingerprint"
      },
      "build": {
        "frameMaterial": "Metal",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a57-5g-awesome-icyblue-256gb-sm-a576blbfins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-f08-lte",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F08 LTE",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 8,
      "weightGrams": 197
    },
    "visuals": {
      "frameColor": "#041e42",
      "backColor": "#041e42",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Helio G99+",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f08-dark-blue-64gb-sm-e085fdbdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f70-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F70 5G",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.5,
      "weightGrams": 192
    },
    "visuals": {
      "frameColor": "#8b96c9",
      "backColor": "#8b96c9",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 1330",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 7.5mm slim, Exynos 1330",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f70-5g-vivid-violet-128gb-sm-e176elvains/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f70-pro-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F70 Pro 5G",
    "releaseYear": 2026,
    "priceInr": 39999,
    "dimensions": {
      "heightMm": 162.4,
      "widthMm": 78.2,
      "thicknessMm": 8.1,
      "weightGrams": 206
    },
    "visuals": {
      "frameColor": "#000000",
      "backColor": "#000000",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 6 Gen 3",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery, 45W charging",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.1, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f70-pro-5g-alpha-black-128gb-sm-e476bzkbins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f70e-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F70e 5G",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 8.2,
      "weightGrams": 199
    },
    "visuals": {
      "frameColor": "#749d8c",
      "backColor": "#749d8c",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": 120,
        "peakNits": 800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 120Hz display, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f70e-5g-limelight-green-128gb-sm-e076blgains/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m08-lte",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M08 LTE",
    "releaseYear": 2026,
    "priceInr": 16999,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 8,
      "weightGrams": 197
    },
    "visuals": {
      "frameColor": "#cbd3ea",
      "backColor": "#cbd3ea",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Helio G99+",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m08-silver-64gb-sm-m085fzsdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m17e-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M17e 5G",
    "releaseYear": 2026,
    "priceInr": 13999,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 8.2,
      "weightGrams": 199
    },
    "visuals": {
      "frameColor": "#72b0bd",
      "backColor": "#72b0bd",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 120Hz display, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m17e-5g-blitz-blue-128gb-sm-m076blbains/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m47-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M47 5G",
    "releaseYear": 2026,
    "priceInr": 39999,
    "dimensions": {
      "heightMm": 162.4,
      "widthMm": 78.2,
      "thicknessMm": 8.1,
      "weightGrams": 206
    },
    "visuals": {
      "frameColor": "#1f9eaf",
      "backColor": "#1f9eaf",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 6 Gen 3",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery, 45W charging",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.1, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m47-5g-blaze-blue-128gb-sm-m476blbbins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-s26",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S26",
    "releaseYear": 2026,
    "priceInr": 87999,
    "dimensions": {
      "heightMm": 149.6,
      "widthMm": 71.7,
      "thicknessMm": 7.2,
      "weightGrams": 167
    },
    "visuals": {
      "frameColor": "#6a5acd",
      "backColor": "#6a5acd",
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.3,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2340x1080",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": "Exynos 2600",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4300 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Ambient Island, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s26/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-s26-fe",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S26 FE",
    "releaseYear": 2026,
    "priceInr": 79999,
    "dimensions": {
      "heightMm": 161.6,
      "widthMm": 76.9,
      "thicknessMm": 7.4,
      "weightGrams": 193
    },
    "visuals": {
      "frameColor": "#bdcfce",
      "backColor": "#bdcfce",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Dynamic AMOLED 2X",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": "Exynos 2500",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4900 mAh",
        "wiredWatts": 45,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 8MP triple camera, 12MP front, Galaxy AI",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6E, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aluminum alloy",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s/galaxy-s26-fe-pistachio-256gb-sm-s741blgcins/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-s26-ultra",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S26 Ultra",
    "releaseYear": 2026,
    "priceInr": 139999,
    "dimensions": {
      "heightMm": 163.6,
      "widthMm": 78.1,
      "thicknessMm": 7.9,
      "weightGrams": 214
    },
    "visuals": {
      "frameColor": "#686884",
      "backColor": "#686884",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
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
        "chipset": "Snapdragon 8 Elite Gen 5 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 60,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP quad camera + 50MP periscope, S Pen, Privacy Display",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v6.0, UWB, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s26-ultra/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-s26-plus",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S26+",
    "releaseYear": 2026,
    "priceInr": 119999,
    "dimensions": {
      "heightMm": 158.4,
      "widthMm": 75.8,
      "thicknessMm": 7.3,
      "weightGrams": 190
    },
    "visuals": {
      "frameColor": "#6a5acd",
      "backColor": "#6a5acd",
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Dynamic AMOLED 2X",
        "resolution": "3120x1440",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": "Exynos 2600",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4900 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Ambient Island, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, UWB, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s26/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-z-flip8",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy Z Flip8",
    "releaseYear": 2026,
    "priceInr": null,
    "dimensions": {
      "heightMm": 166.9,
      "widthMm": 75.4,
      "thicknessMm": 6.1,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#efc2e1",
      "backColor": "#efc2e1",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.9,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2520x1080",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": "Exynos 2600 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4300 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "6.9-inch foldable AMOLED + FlexWindow, 50MP dual camera, 180g",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP48"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-flip8/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-z-fold8",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy Z Fold8",
    "releaseYear": 2026,
    "priceInr": 179999,
    "dimensions": {
      "heightMm": 123.9,
      "widthMm": 161.4,
      "thicknessMm": 4.5,
      "weightGrams": 201
    },
    "visuals": {
      "frameColor": "#bcb7ca",
      "backColor": "#bcb7ca",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 7.6,
        "type": "Dynamic AMOLED 2X",
        "resolution": "1848x2448",
        "refreshHz": 120,
        "peakNits": 3000
      },
      "performance": {
        "chipset": "Snapdragon 8 Elite Gen 5 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4800 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "7.6-inch 4:3 foldable AMOLED, 201g lightweight, Flex Titanium",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v6.0, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP48"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-fold8/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-z-fold8-ultra",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy Z Fold8 Ultra",
    "releaseYear": 2026,
    "priceInr": 199999,
    "dimensions": {
      "heightMm": 158.4,
      "widthMm": 143.2,
      "thicknessMm": 4.1,
      "weightGrams": 215
    },
    "visuals": {
      "frameColor": "#4f4f5c",
      "backColor": "#4f4f5c",
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 8,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2504x2256",
        "refreshHz": 120,
        "peakNits": 3000
      },
      "performance": {
        "chipset": "Snapdragon 8 Elite Gen 5 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "8.0-inch foldable AMOLED, 200MP triple camera, 4.1mm slim",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v6.0, UWB, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP48"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-fold8-ultra/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-a06-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A06 5G",
    "releaseYear": 2025,
    "priceInr": 10499,
    "dimensions": {
      "heightMm": 167.3,
      "widthMm": 77.3,
      "thicknessMm": 8,
      "weightGrams": 191
    },
    "visuals": {
      "frameColor": "#cad9d3",
      "backColor": "#cad9d3",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 12 5G bands",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a06-5g-light-green-64gb-sm-a066blgdins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a07",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A07",
    "releaseYear": 2025,
    "priceInr": 13499,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 7.6,
      "weightGrams": 184
    },
    "visuals": {
      "frameColor": "#4a4f59",
      "backColor": "#4a4f59",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Helio G99",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 7.6mm slim design, 6 OS upgrades",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a07-black-64gb-sm-a075fzkdins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a17-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A17 5G",
    "releaseYear": 2025,
    "priceInr": 29999,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.5,
      "weightGrams": 192
    },
    "visuals": {
      "frameColor": "#404145",
      "backColor": "#404145",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": null,
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, Gorilla Glass Victus, Gemini Live",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a17-5g-black-128gb-sm-a176bzklins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a26-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A26 5G",
    "releaseYear": 2025,
    "priceInr": 22999,
    "dimensions": {
      "heightMm": 164,
      "widthMm": 77.5,
      "thicknessMm": 7.7,
      "weightGrams": 200
    },
    "visuals": {
      "frameColor": "#bce5df",
      "backColor": "#bce5df",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 1380",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 8MP + 2MP triple camera, 120Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP67"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a26-5g-mint-128gb-sm-a266blgmins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a36-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A36 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 162.9,
      "widthMm": 78.2,
      "thicknessMm": 7.4,
      "weightGrams": 195
    },
    "visuals": {
      "frameColor": "#c6cce7",
      "backColor": "#c6cce7",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "Snapdragon 6 Gen 3",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 8MP + 5MP triple camera, Awesome Intelligence",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP67"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a36-5g-awesome-lavender-128gb-sm-a366elvjins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a56-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A56 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 162.2,
      "widthMm": 77.5,
      "thicknessMm": 7.4,
      "weightGrams": 198
    },
    "visuals": {
      "frameColor": "#53565a",
      "backColor": "#53565a",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "Exynos 1580",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 5MP triple camera, Awesome Intelligence",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": "Metal",
        "ip": "IP67"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a56-5g-awesome-graphite-128gb-sm-a566ezkzins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-f06-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F06 5G",
    "releaseYear": 2025,
    "priceInr": 9499,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 8,
      "weightGrams": 191
    },
    "visuals": {
      "frameColor": "#7ab7dc",
      "backColor": "#7ab7dc",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, Dimensity 6300 5G",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f06-bahama-blue-64gb-sm-e066bzbdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f07",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F07",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 7.6,
      "weightGrams": 184
    },
    "visuals": {
      "frameColor": "#304e53",
      "backColor": "#304e53",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Helio G99",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 7.6mm slim, Helio G99",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f07-green-64gb-sm-e075fzgdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f16-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F16 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.9,
      "weightGrams": 191
    },
    "visuals": {
      "frameColor": "#006ebc",
      "backColor": "#006ebc",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": null,
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 90Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f16-5g-blue-128gb-sm-e166pzbdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f17-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F17 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.5,
      "weightGrams": 192
    },
    "visuals": {
      "frameColor": "#404145",
      "backColor": "#404145",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": 1100
      },
      "performance": {
        "chipset": "Exynos 1330",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 7.5mm slim, Gorilla Glass Victus",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f17-5g-black-128gb-sm-e176bzkains/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f36-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F36 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.7,
      "weightGrams": 197
    },
    "visuals": {
      "frameColor": "#d85f67",
      "backColor": "#d85f67",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": null,
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 8MP + 2MP triple camera, Circle to Search, 120Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f36-5g-coral-red-128gb-sm-e366bzrbins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f56-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F56 5G",
    "releaseYear": 2025,
    "priceInr": 25999,
    "dimensions": {
      "heightMm": 162,
      "widthMm": 77.3,
      "thicknessMm": 7.2,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#1c6c78",
      "backColor": "#1c6c78",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED Plus",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": null,
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 8MP + 2MP triple camera, 7.2mm slim, glass back",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f56-5g-green-128gb-sm-e566bzgains/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m06-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M06 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 8,
      "weightGrams": 191
    },
    "visuals": {
      "frameColor": "#3d3f49",
      "backColor": "#3d3f49",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, Dimensity 6300 5G",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m06-5g-blazing-black-64gb-sm-m066bzkdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m07",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M07",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 7.6,
      "weightGrams": 184
    },
    "visuals": {
      "frameColor": "#211e16",
      "backColor": "#211e16",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Helio G99",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 7.6mm slim, Helio G99",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m07-black-64gb-sm-m075fzkdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m16-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M16 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.9,
      "weightGrams": 191
    },
    "visuals": {
      "frameColor": "#484754",
      "backColor": "#484754",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 90Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m16-5g-black-128gb-sm-m166pzkdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m17-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M17 5G",
    "releaseYear": 2025,
    "priceInr": 22999,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.5,
      "weightGrams": 192
    },
    "visuals": {
      "frameColor": "#c9c9c8",
      "backColor": "#c9c9c8",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 1330",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 7.5mm slim, Gorilla Glass Victus",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m17-5g-moonlight-silver-128gb-sm-m176bzsains/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m36-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M36 5G",
    "releaseYear": 2025,
    "priceInr": 16499,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.7,
      "weightGrams": 197
    },
    "visuals": {
      "frameColor": "#749d8c",
      "backColor": "#749d8c",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": null,
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, Circle to Search, Gemini Live",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m36-5g-serene-green-128gb-sm-m366blgbins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m56-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M56 5G",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 162,
      "widthMm": 77.3,
      "thicknessMm": 7.2,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#cad9d3",
      "backColor": "#cad9d3",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED Plus",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": null,
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, 7.2mm slim, Gorilla Glass Victus+",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m-light-green-128gb-sm-m566blgains/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-s25",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S25",
    "releaseYear": 2025,
    "priceInr": 80999,
    "dimensions": {
      "heightMm": 146.9,
      "widthMm": 70.5,
      "thicknessMm": 7.2,
      "weightGrams": 162
    },
    "visuals": {
      "frameColor": "#1f305e",
      "backColor": "#1f305e",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.2,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2340x1080",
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
        "capacity": "4000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s25/specs/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s25-edge",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S25 Edge",
    "releaseYear": 2025,
    "priceInr": 109999,
    "dimensions": {
      "heightMm": 158.2,
      "widthMm": 75.6,
      "thicknessMm": 5.8,
      "weightGrams": 163
    },
    "visuals": {
      "frameColor": "#c3c7cc",
      "backColor": "#c3c7cc",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Dynamic AMOLED 2X",
        "resolution": "3120x1440",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 8 Elite for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3900 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP + 12MP dual camera, 5.8mm slim titanium design",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, UWB, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Titanium",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s25-edge/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-s25-fe",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S25 FE",
    "releaseYear": 2025,
    "priceInr": 59999,
    "dimensions": {
      "heightMm": 161.3,
      "widthMm": 76.6,
      "thicknessMm": 7.4,
      "weightGrams": 190
    },
    "visuals": {
      "frameColor": "#202226",
      "backColor": "#202226",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Dynamic AMOLED 2X",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 2400",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4900 mAh",
        "wiredWatts": 45,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 8MP triple camera, 12MP front, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s/galaxy-s25-fe-jetblack-128gb-sm-s731bzkbins/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-s25-ultra",
    "name": "Galaxy S25 Ultra",
    "dimensions": {
      "widthMm": 77.6,
      "weightGrams": 218,
      "thicknessMm": 8.2,
      "heightMm": 162.8
    },
    "priceInr": 129999,
    "brand": "Samsung",
    "category": "phone",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "visuals": {
      "backColor": "#6b7280",
      "lenses": 3,
      "frameColor": "#8f939a",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ]
    },
    "specs": {
      "display": {
        "type": "Dynamic AMOLED 2X",
        "sizeInches": 6.9,
        "resolution": "3120x1440",
        "peakNits": 2600,
        "refreshHz": 120
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP quad camera + 50MP periscope, S Pen",
        "portsOrSensors": "USB-C, Wi-Fi 7, Ultrasonic fingerprint"
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Titanium"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 256,
        "chipset": "Snapdragon 8 Elite for Galaxy",
        "ramGb": 12
      },
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": 15,
        "wiredWatts": 45
      }
    },
    "releaseYear": 2025,
    "sourceUrl": "https://www.samsung.com/in/smartphones/"
  },
  {
    "id": "galaxy-s25-plus",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S25+",
    "releaseYear": 2025,
    "priceInr": 99999,
    "dimensions": {
      "heightMm": 158.4,
      "widthMm": 75.8,
      "thicknessMm": 7.3,
      "weightGrams": 190
    },
    "visuals": {
      "frameColor": "#a8c1d8",
      "backColor": "#a8c1d8",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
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
        "capacity": "4900 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, UWB, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s25/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-z-flip7",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy Z Flip7",
    "releaseYear": 2025,
    "priceInr": 109999,
    "dimensions": {
      "heightMm": 166.7,
      "widthMm": 75.2,
      "thicknessMm": 6.5,
      "weightGrams": 188
    },
    "visuals": {
      "frameColor": "#3c5b8a",
      "backColor": "#3c5b8a",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.9,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2520x1080",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": null,
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4300 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "6.9-inch foldable AMOLED + 4.1-inch FlexWindow, 50MP dual camera",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-flip7/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-z-flip7-fe",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy Z Flip7 FE",
    "releaseYear": 2025,
    "priceInr": null,
    "dimensions": {
      "heightMm": 165.1,
      "widthMm": 71.9,
      "thicknessMm": 6.9,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#212721",
      "backColor": "#212721",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2640x1080",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": null,
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "6.7-inch foldable AMOLED + FlexWindow, 50MP dual camera",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-flip7-fe/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-z-fold7",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy Z Fold7",
    "releaseYear": 2025,
    "priceInr": 174999,
    "dimensions": {
      "heightMm": 158.4,
      "widthMm": 143.2,
      "thicknessMm": 4.2,
      "weightGrams": 215
    },
    "visuals": {
      "frameColor": "#3c5b8a",
      "backColor": "#3c5b8a",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 8,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2184x1968",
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
        "capacity": "4400 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "8.0-inch foldable AMOLED, 200MP triple camera, 4.2mm slim fold",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-fold7/specs/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-a06",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A06",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 167.3,
      "widthMm": 77.3,
      "thicknessMm": 8,
      "weightGrams": 189
    },
    "visuals": {
      "frameColor": "#d5e0ea",
      "backColor": "#d5e0ea",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": null,
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 5000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a06-light-blue-64gb-sm-a065flbdins/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-a16-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A16 5G",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.9,
      "weightGrams": 192
    },
    "visuals": {
      "frameColor": "#444e5a",
      "backColor": "#444e5a",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": null,
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6 OS upgrades",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a16-5g-blue-black-128gb-sm-a166pzkbins/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-a35-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A35 5G",
    "releaseYear": 2024,
    "priceInr": 27999,
    "dimensions": {
      "heightMm": 161.7,
      "widthMm": 78,
      "thicknessMm": 8.2,
      "weightGrams": 209
    },
    "visuals": {
      "frameColor": "#3e424b",
      "backColor": "#3e424b",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.6,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "Exynos 1380",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, 120Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": "Metal",
        "ip": "IP67"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a35-5g-awesome-navy-128gb-sm-a356ezkjins/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-a55-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A55 5G",
    "releaseYear": 2024,
    "priceInr": 36999,
    "dimensions": {
      "heightMm": 161.1,
      "widthMm": 77.4,
      "thicknessMm": 8.2,
      "weightGrams": 213
    },
    "visuals": {
      "frameColor": "#3e424b",
      "backColor": "#3e424b",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.6,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "Exynos 1480",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, 32MP front, Knox Vault",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP67"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a55-5g-awesome-navy-128gb-sm-a556ezkzins/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-f05",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F05",
    "releaseYear": 2024,
    "priceInr": 7999,
    "dimensions": {
      "heightMm": 168.8,
      "widthMm": 78.2,
      "thicknessMm": 8.8,
      "weightGrams": 195
    },
    "visuals": {
      "frameColor": "#3a5081",
      "backColor": "#3a5081",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Helio G85",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, leather pattern finish",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f05-blue-64gb-sm-e055fdbdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f15-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F15 5G",
    "releaseYear": 2024,
    "priceInr": 11999,
    "dimensions": {
      "heightMm": 160.1,
      "widthMm": 76.8,
      "thicknessMm": 9.3,
      "weightGrams": 217
    },
    "visuals": {
      "frameColor": "#211e16",
      "backColor": "#211e16",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.5,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6100+",
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f15-5g-black-128gb-sm-e156bzkdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f55-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F55 5G",
    "releaseYear": 2024,
    "priceInr": 26999,
    "dimensions": {
      "heightMm": 163.9,
      "widthMm": 76.5,
      "thicknessMm": 7.8,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#000000",
      "backColor": "#000000",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED Plus",
        "resolution": "1080x2400",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 7 Gen 1",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, 50MP front, Vegan Leather design",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.2, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f55-raisin-black-128gb-sm-e556bzkains/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m05",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M05",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 168.8,
      "widthMm": 78.2,
      "thicknessMm": 8.8,
      "weightGrams": 195
    },
    "visuals": {
      "frameColor": "#a5dfd3",
      "backColor": "#a5dfd3",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "MediaTek Helio G85",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 5000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m05-light-blue-64gb-sm-m055flgdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m15-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M15 5G",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 160.1,
      "widthMm": 76.8,
      "thicknessMm": 9.3,
      "weightGrams": 217
    },
    "visuals": {
      "frameColor": "#3a414a",
      "backColor": "#3a414a",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.5,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": 800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6100+",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m15-5g-dark-blue-128gb-sm-m156bdbhinu/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-m35-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M35 5G",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 162.3,
      "widthMm": 78.6,
      "thicknessMm": 9.1,
      "weightGrams": 222
    },
    "visuals": {
      "frameColor": "#9db9c3",
      "backColor": "#9db9c3",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.6,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "Exynos 1380",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 8MP + 2MP triple camera, 6000mAh battery, Vapor Chamber",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m35-5g-light-blue-128gb-sm-m356blbbins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-m55-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M55 5G",
    "releaseYear": 2024,
    "priceInr": 26999,
    "dimensions": {
      "heightMm": 163.9,
      "widthMm": 76.5,
      "thicknessMm": 7.8,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#14192f",
      "backColor": "#14192f",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED Plus",
        "resolution": "1080x2400",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "Snapdragon 7 Gen 1",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, 50MP front, 45W charging",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.2, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m55-5g-black-128gb-sm-m556bzkains/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-m55s-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy M55s 5G",
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 163.9,
      "widthMm": 76.5,
      "thicknessMm": 7.8,
      "weightGrams": 180
    },
    "visuals": {
      "frameColor": "#303233",
      "backColor": "#303233",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED Plus",
        "resolution": "1080x2400",
        "refreshHz": 120,
        "peakNits": 1000
      },
      "performance": {
        "chipset": "Snapdragon 7 Gen 1",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, 50MP front, 45W charging",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.2, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m55s-black-128gb-sm-m558bzkains/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-s24",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S24",
    "releaseYear": 2024,
    "priceInr": 79999,
    "dimensions": {
      "heightMm": 147,
      "widthMm": 70.6,
      "thicknessMm": 7.6,
      "weightGrams": 167
    },
    "visuals": {
      "frameColor": "#4e476e",
      "backColor": "#4e476e",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.2,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2340x1080",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": null,
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s24/buy/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s24-fe",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S24 FE",
    "releaseYear": 2024,
    "priceInr": 59999,
    "dimensions": {
      "heightMm": 162,
      "widthMm": 77.3,
      "thicknessMm": 8,
      "weightGrams": 213
    },
    "visuals": {
      "frameColor": "#759bc4",
      "backColor": "#759bc4",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Dynamic AMOLED 2X",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 2400e",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4700 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 8MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s24-fe/buy/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s24-ultra",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S24 Ultra",
    "releaseYear": 2024,
    "priceInr": 129999,
    "dimensions": {
      "heightMm": 162.3,
      "widthMm": 79,
      "thicknessMm": 8.6,
      "weightGrams": 232
    },
    "visuals": {
      "frameColor": "#8b8882",
      "backColor": "#8b8882",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.8,
        "type": "Dynamic AMOLED 2X",
        "resolution": "3120x1440",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": "Snapdragon 8 Gen 3 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP quad camera + 5x optical zoom, S Pen, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, UWB, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Titanium",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s24-ultra/buy/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s24-plus",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S24+",
    "releaseYear": 2024,
    "priceInr": 99999,
    "dimensions": {
      "heightMm": 158.5,
      "widthMm": 75.9,
      "thicknessMm": 7.7,
      "weightGrams": 196
    },
    "visuals": {
      "frameColor": "#f1d77b",
      "backColor": "#f1d77b",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Dynamic AMOLED 2X",
        "resolution": "3120x1440",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": null,
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4900 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, UWB, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s24/buy/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-z-flip6",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy Z Flip6",
    "releaseYear": 2024,
    "priceInr": 109999,
    "dimensions": {
      "heightMm": 165.1,
      "widthMm": 71.9,
      "thicknessMm": 6.9,
      "weightGrams": 187
    },
    "visuals": {
      "frameColor": "#6c92b8",
      "backColor": "#6c92b8",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "lenses": 2
    },
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2640x1080",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 8 Gen 3 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "6.7-inch foldable AMOLED + FlexWindow, 50MP dual camera",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, Bluetooth v5.3, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP48"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-flip6/buy/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-z-fold6",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy Z Fold6",
    "releaseYear": 2024,
    "priceInr": 164999,
    "dimensions": {
      "heightMm": 153.5,
      "widthMm": 132.6,
      "thicknessMm": 5.6,
      "weightGrams": 239
    },
    "visuals": {
      "frameColor": "#2f3b52",
      "backColor": "#2f3b52",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 7.6,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2160x1856",
        "refreshHz": 120,
        "peakNits": 2600
      },
      "performance": {
        "chipset": "Snapdragon 8 Gen 3 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4400 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "7.6-inch foldable AMOLED, 50MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, Bluetooth v5.3, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP48"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-fold6/buy/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-a15-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy A15 5G",
    "releaseYear": 2023,
    "priceInr": null,
    "dimensions": {
      "heightMm": 160.1,
      "widthMm": 76.8,
      "thicknessMm": 8.4,
      "weightGrams": 200
    },
    "visuals": {
      "frameColor": "#3f4251",
      "backColor": "#3f4251",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.5,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": 800
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6100+",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 90Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a15-5g-blue-black-128gb-sm-a156ezknins/",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-s23",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S23",
    "releaseYear": 2023,
    "priceInr": 74999,
    "dimensions": {
      "heightMm": 146.3,
      "widthMm": 70.9,
      "thicknessMm": 7.6,
      "weightGrams": 168
    },
    "visuals": {
      "frameColor": "#2a2b2e",
      "backColor": "#2a2b2e",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.1,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2340x1080",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 8 Gen 2 for Galaxy",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "3900 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, 3x optical zoom",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s23/buy/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s23-fe",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S23 FE",
    "releaseYear": 2023,
    "priceInr": 49999,
    "dimensions": {
      "heightMm": 158,
      "widthMm": 76.5,
      "thicknessMm": 8.2,
      "weightGrams": 209
    },
    "visuals": {
      "frameColor": "#a8d5c2",
      "backColor": "#a8d5c2",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.4,
        "type": "Dynamic AMOLED 2X",
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": null,
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 8MP triple camera, 3x optical zoom",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s23-fe/buy/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s23-ultra",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S23 Ultra",
    "releaseYear": 2023,
    "priceInr": 124999,
    "dimensions": {
      "heightMm": 163.4,
      "widthMm": 78.1,
      "thicknessMm": 8.9,
      "weightGrams": 233
    },
    "visuals": {
      "frameColor": "#5c665d",
      "backColor": "#5c665d",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.8,
        "type": "Dynamic AMOLED 2X",
        "resolution": "3088x1440",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 8 Gen 2 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP quad camera + 10x optical zoom, S Pen",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, UWB, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s23-ultra/buy/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s23-plus",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S23+",
    "releaseYear": 2023,
    "priceInr": 94999,
    "dimensions": {
      "heightMm": 157.8,
      "widthMm": 76.2,
      "thicknessMm": 7.6,
      "weightGrams": 195
    },
    "visuals": {
      "frameColor": "#e7e4dc",
      "backColor": "#e7e4dc",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.6,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2340x1080",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Snapdragon 8 Gen 2 for Galaxy",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4700 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, 3x optical zoom",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, UWB, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s23/buy/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-f13",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy F13",
    "releaseYear": 2022,
    "priceInr": 11999,
    "dimensions": {
      "heightMm": 165.4,
      "widthMm": 76.9,
      "thicknessMm": 9.3,
      "weightGrams": 207
    },
    "visuals": {
      "frameColor": "#7ab7dc",
      "backColor": "#7ab7dc",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.6,
        "type": "PLS LCD",
        "resolution": "1080x2408",
        "refreshHz": null,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 850",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": 15,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.0, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f13-4gb-ram-awesomeblue-64gb-sm-e135flbdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-s21-fe-5g",
    "category": "phone",
    "brand": "Samsung",
    "name": "Galaxy S21 FE 5G",
    "releaseYear": 2022,
    "priceInr": 49999,
    "dimensions": {
      "heightMm": 155.7,
      "widthMm": 74.5,
      "thicknessMm": 7.9,
      "weightGrams": 177
    },
    "visuals": {
      "frameColor": "#8b9384",
      "backColor": "#8b9384",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "specs": {
      "display": {
        "sizeInches": 6.4,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2340x1080",
        "refreshHz": 120,
        "peakNits": null
      },
      "performance": {
        "chipset": "Exynos 2100",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 25,
        "wirelessWatts": 15
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP + 12MP + 8MP triple camera, 3x optical zoom, 32MP front",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP68"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s21-5g/specs/",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "ipad-air-11-m4",
    "dimensions": {
      "widthMm": 178.5,
      "heightMm": 247.6,
      "thicknessMm": 6.1,
      "weightGrams": 464
    },
    "releaseYear": 2026,
    "priceInr": 64900,
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, Touch ID",
        "primaryFeature": "12MP rear, 12MP landscape front"
      },
      "battery": {
        "wiredWatts": 20,
        "wirelessWatts": 0,
        "capacity": "28.93 Wh"
      },
      "performance": {
        "storageGb": 128,
        "benchmarkScore": null,
        "ramGb": 12,
        "chipset": "Apple M4"
      },
      "display": {
        "type": "Liquid Retina LCD",
        "sizeInches": 11,
        "refreshHz": 60,
        "resolution": "2360x1640",
        "peakNits": 500
      },
      "build": {
        "ip": "None",
        "frameMaterial": "Aluminum"
      }
    },
    "name": "iPad Air 11-inch (M4)",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "category": "tablet",
    "brand": "Apple",
    "visuals": {
      "frameColor": "#6f8aa5",
      "lenses": 1,
      "backColor": "#6f8aa5",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ]
    }
  },
  {
    "id": "ipad-air-13-m4",
    "visuals": {
      "frameColor": "#8e939c",
      "backColor": "#8e939c",
      "lenses": 1,
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ]
    },
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "12MP rear, 12MP landscape front",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, Touch ID"
      },
      "display": {
        "type": "Liquid Retina LCD",
        "peakNits": 500,
        "resolution": "2732x2048",
        "refreshHz": 60,
        "sizeInches": 13
      },
      "battery": {
        "capacity": "36.59 Wh",
        "wirelessWatts": 0,
        "wiredWatts": 20
      },
      "performance": {
        "ramGb": 12,
        "chipset": "Apple M4",
        "benchmarkScore": null,
        "storageGb": 128
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "releaseYear": 2026,
    "brand": "Apple",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "dimensions": {
      "widthMm": 214.9,
      "heightMm": 280.6,
      "thicknessMm": 6.1,
      "weightGrams": 617
    },
    "category": "tablet",
    "name": "iPad Air 13-inch (M4)",
    "priceInr": 84900
  },
  {
    "id": "ipad-pro-11-m5",
    "category": "tablet",
    "dimensions": {
      "heightMm": 249.7,
      "thicknessMm": 5.3,
      "weightGrams": 444,
      "widthMm": 177.5
    },
    "releaseYear": 2025,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "visuals": {
      "frameColor": "#a7adb8",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#a7adb8",
      "lenses": 1
    },
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "priceInr": 99900,
    "specs": {
      "display": {
        "refreshHz": 120,
        "resolution": "2420x1668",
        "peakNits": 1600,
        "sizeInches": 11,
        "type": "Ultra Retina XDR tandem OLED (ProMotion)"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Thunderbolt / USB4, Wi-Fi 7, Face ID",
        "primaryFeature": "12MP rear, 12MP landscape Center Stage front"
      },
      "battery": {
        "wirelessWatts": 0,
        "capacity": "31.29 Wh",
        "wiredWatts": null
      },
      "performance": {
        "ramGb": 12,
        "chipset": "Apple M5",
        "benchmarkScore": null,
        "storageGb": 256
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "name": "iPad Pro 11-inch (M5)",
    "brand": "Apple"
  },
  {
    "id": "ipad-pro-13-m5",
    "releaseYear": 2025,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "category": "tablet",
    "name": "iPad Pro 13-inch (M5)",
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "specs": {
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      },
      "display": {
        "refreshHz": 120,
        "sizeInches": 13,
        "type": "Ultra Retina XDR tandem OLED (ProMotion)",
        "resolution": "2752x2064",
        "peakNits": 1600
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "Apple M5",
        "storageGb": 256,
        "ramGb": 12
      },
      "battery": {
        "capacity": "38.99 Wh",
        "wirelessWatts": 0,
        "wiredWatts": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Thunderbolt / USB4, Wi-Fi 7, Face ID",
        "primaryFeature": "12MP rear, 12MP landscape Center Stage front"
      }
    },
    "brand": "Apple",
    "dimensions": {
      "heightMm": 281.6,
      "thicknessMm": 5.1,
      "widthMm": 215.5,
      "weightGrams": 579
    },
    "priceInr": 129900,
    "visuals": {
      "frameColor": "#2a2b2e",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#2a2b2e",
      "lenses": 1
    }
  },
  {
    "id": "macbook-air-13-m5",
    "sourceUrl": "https://www.apple.com/in/mac/",
    "visuals": {
      "backColor": "#9ca3af",
      "lenses": 0,
      "frameColor": "#9ca3af",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ]
    },
    "dimensions": {
      "heightMm": 215,
      "widthMm": 304.1,
      "weightGrams": 1230,
      "thicknessMm": 11.3
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "category": "laptop",
    "releaseYear": 2026,
    "name": "MacBook Air 13-inch (M5)",
    "brand": "Apple",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "12MP Center Stage webcam with Desk View",
        "portsOrSensors": "2x Thunderbolt 4, MagSafe 3, headphone jack"
      },
      "battery": {
        "wiredWatts": 70,
        "capacity": "53.8 Wh",
        "wirelessWatts": 0
      },
      "display": {
        "sizeInches": 13.6,
        "type": "Liquid Retina",
        "resolution": "2560x1664",
        "peakNits": 500,
        "refreshHz": 60
      },
      "performance": {
        "ramGb": 16,
        "storageGb": 512,
        "benchmarkScore": null,
        "chipset": "Apple M5"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      }
    },
    "priceInr": 119900
  },
  {
    "id": "macbook-air-15-m5",
    "sourceUrl": "https://www.apple.com/in/mac/",
    "brand": "Apple",
    "specs": {
      "build": {
        "ip": "None",
        "frameMaterial": "Aluminum"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "2x Thunderbolt 4, MagSafe 3, headphone jack",
        "primaryFeature": "12MP Center Stage webcam with Desk View"
      },
      "display": {
        "type": "Liquid Retina",
        "peakNits": 500,
        "resolution": "2880x1864",
        "refreshHz": 60,
        "sizeInches": 15.3
      },
      "performance": {
        "chipset": "Apple M5",
        "benchmarkScore": null,
        "ramGb": 16,
        "storageGb": 512
      },
      "battery": {
        "capacity": "66.5 Wh",
        "wiredWatts": 70,
        "wirelessWatts": 0
      }
    },
    "name": "MacBook Air 15-inch (M5)",
    "category": "laptop",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "dimensions": {
      "heightMm": 237.6,
      "widthMm": 340.4,
      "weightGrams": 1510,
      "thicknessMm": 11.5
    },
    "releaseYear": 2026,
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#b8c3d1",
      "lenses": 0,
      "backColor": "#b8c3d1"
    },
    "priceInr": 144900
  },
  {
    "id": "macbook-pro-14-m6",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "category": "laptop",
    "name": "MacBook Pro 14-inch (M6)",
    "releaseYear": 2026,
    "sourceUrl": "https://www.apple.com/in/mac/",
    "specs": {
      "battery": {
        "wiredWatts": 70,
        "capacity": "72.6 Wh",
        "wirelessWatts": 0
      },
      "build": {
        "ip": "None",
        "frameMaterial": "Aluminum"
      },
      "performance": {
        "chipset": "Apple M6",
        "ramGb": 16,
        "benchmarkScore": null,
        "storageGb": 1024
      },
      "connectivityAndExtras": {
        "portsOrSensors": "3x Thunderbolt, HDMI, SDXC, MagSafe 3",
        "primaryFeature": "12MP Center Stage webcam, studio-quality mics"
      },
      "display": {
        "refreshHz": 120,
        "peakNits": 1600,
        "type": "Liquid Retina XDR (ProMotion)",
        "resolution": "3024x1964",
        "sizeInches": 14.2
      }
    },
    "visuals": {
      "backColor": "#2a2b2e",
      "lenses": 0,
      "screenWallpaperGradient": [
        "#ff9a9e",
        "#fad0c4"
      ],
      "frameColor": "#2a2b2e"
    },
    "priceInr": 239900,
    "brand": "Apple",
    "dimensions": {
      "widthMm": 312.6,
      "heightMm": 221.2,
      "thicknessMm": 15.5,
      "weightGrams": 1550
    }
  },
  {
    "id": "asus-zenbook-s14-ux5406",
    "visuals": {
      "frameColor": "#9ea3aa",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "backColor": "#9ea3aa",
      "lenses": 0
    },
    "priceInr": 142990,
    "releaseYear": 2024,
    "specs": {
      "build": {
        "frameMaterial": "Ceraluminum",
        "ip": "None"
      },
      "connectivityAndExtras": {
        "primaryFeature": "FHD IR webcam, Wi-Fi 7, Copilot+ PC",
        "portsOrSensors": "Thunderbolt 4, USB-C, HDMI, 3.5mm audio jack"
      },
      "battery": {
        "wirelessWatts": 0,
        "capacity": "77 Wh",
        "wiredWatts": 65
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "Intel Core Ultra 7 256V",
        "storageGb": 512,
        "ramGb": 16
      },
      "display": {
        "refreshHz": 120,
        "resolution": "2880x1800",
        "peakNits": 500,
        "sizeInches": 14,
        "type": "3K ASUS Lumina OLED"
      }
    },
    "brand": "ASUS",
    "sourceUrl": "https://www.asus.com/in/laptops/for-home/zenbook/",
    "category": "laptop",
    "dimensions": {
      "heightMm": 214.7,
      "thicknessMm": 11.9,
      "weightGrams": 1200,
      "widthMm": 310.3
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "name": "Zenbook S 14 OLED (UX5406)"
  }
];
