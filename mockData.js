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
