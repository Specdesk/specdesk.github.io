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
    "dimensions": {
      "widthMm": 71.9,
      "heightMm": 150,
      "weightGrams": 211,
      "thicknessMm": 8.75
    },
    "priceInr": 164900,
    "name": "iPhone 18 Pro",
    "specs": {
      "performance": {
        "benchmarkScore": null,
        "chipset": "A20 Pro",
        "storageGb": 256,
        "ramGb": 12
      },
      "display": {
        "refreshHz": 120,
        "resolution": "2622x1206",
        "sizeInches": 6.3,
        "type": "Super Retina XDR OLED (ProMotion)",
        "peakNits": 3000
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP triple, variable-aperture main, 4x telephoto",
        "portsOrSensors": "USB-C, Wi-Fi 7, Apple C2 modem"
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum"
      },
      "battery": {
        "wiredWatts": 60,
        "wirelessWatts": 25,
        "capacity": "4056 mAh"
      }
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 3,
      "backColor": "#6b2737",
      "frameColor": "#6b2737"
    },
    "brand": "Apple",
    "category": "phone",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "releaseYear": 2026
  },
  {
    "id": "iphone-18-pro-max",
    "brand": "Apple",
    "name": "iPhone 18 Pro Max",
    "category": "phone",
    "visuals": {
      "lenses": 3,
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#c9ced6",
      "frameColor": "#c9ced6"
    },
    "releaseYear": 2026,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "dimensions": {
      "weightGrams": 249,
      "heightMm": 163.4,
      "widthMm": 78,
      "thicknessMm": 8.75
    },
    "priceInr": 179900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "specs": {
      "battery": {
        "capacity": "Not published",
        "wiredWatts": 60,
        "wirelessWatts": 25
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      },
      "performance": {
        "storageGb": 256,
        "ramGb": 12,
        "chipset": "A20 Pro",
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP triple, variable-aperture main, 4x telephoto",
        "portsOrSensors": "USB-C, Wi-Fi 7, Apple C2 modem"
      },
      "display": {
        "type": "Super Retina XDR OLED (ProMotion)",
        "refreshHz": 120,
        "resolution": "2868x1320",
        "sizeInches": 6.9,
        "peakNits": 3000
      }
    }
  },
  {
    "id": "iphone-17",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#9db4d6",
      "lenses": 2,
      "frameColor": "#b8c3d1"
    },
    "releaseYear": 2025,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "brand": "Apple",
    "category": "phone",
    "name": "iPhone 17",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "dimensions": {
      "widthMm": 71.5,
      "heightMm": 149.6,
      "thicknessMm": 7.95,
      "weightGrams": 177
    },
    "priceInr": 82900,
    "specs": {
      "performance": {
        "storageGb": 256,
        "benchmarkScore": null,
        "chipset": "A19",
        "ramGb": 8
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum"
      },
      "display": {
        "type": "Super Retina XDR OLED (ProMotion)",
        "refreshHz": 120,
        "resolution": "2622x1206",
        "sizeInches": 6.3,
        "peakNits": 3000
      },
      "battery": {
        "wirelessWatts": 25,
        "wiredWatts": 40,
        "capacity": "3692 mAh"
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP Fusion Main + 48MP Ultra Wide, 18MP Center Stage front",
        "portsOrSensors": "USB-C, Wi-Fi 7, Ceramic Shield 2"
      }
    }
  },
  {
    "id": "iphone-17-pro",
    "dimensions": {
      "thicknessMm": 8.75,
      "weightGrams": 206,
      "widthMm": 71.9,
      "heightMm": 150
    },
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "releaseYear": 2025,
    "category": "phone",
    "brand": "Apple",
    "priceInr": 134900,
    "specs": {
      "performance": {
        "chipset": "A19 Pro",
        "benchmarkScore": null,
        "ramGb": 12,
        "storageGb": 256
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      },
      "display": {
        "refreshHz": 120,
        "sizeInches": 6.3,
        "resolution": "2622x1206",
        "peakNits": 3000,
        "type": "Super Retina XDR OLED (ProMotion)"
      },
      "battery": {
        "capacity": "3988 mAh",
        "wirelessWatts": 25,
        "wiredWatts": 40
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, LiDAR",
        "primaryFeature": "48MP triple, 4x telephoto (8x optical-quality)"
      }
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "backColor": "#c8692a",
      "frameColor": "#c8692a",
      "lenses": 3
    },
    "name": "iPhone 17 Pro"
  },
  {
    "id": "iphone-16",
    "name": "iPhone 16",
    "releaseYear": 2024,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "specs": {
      "display": {
        "resolution": "2556x1179",
        "type": "Super Retina XDR OLED",
        "sizeInches": 6.1,
        "refreshHz": 60,
        "peakNits": 2000
      },
      "performance": {
        "storageGb": 128,
        "chipset": "A18",
        "ramGb": 8,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP Fusion + 12MP Ultra Wide, Camera Control",
        "portsOrSensors": "USB-C (USB 2), Wi-Fi 7"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      },
      "battery": {
        "capacity": "3561 mAh",
        "wiredWatts": 20,
        "wirelessWatts": 25
      }
    },
    "category": "phone",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "brand": "Apple",
    "visuals": {
      "backColor": "#6a8f9e",
      "frameColor": "#bcc4c8",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 2
    },
    "priceInr": 79900,
    "dimensions": {
      "heightMm": 147.6,
      "widthMm": 71.6,
      "thicknessMm": 7.8,
      "weightGrams": 170
    }
  },
  {
    "id": "iphone-16-pro",
    "priceInr": 119900,
    "brand": "Apple",
    "releaseYear": 2024,
    "visuals": {
      "lenses": 3,
      "backColor": "#a9835f",
      "frameColor": "#a9835f",
      "screenWallpaperGradient": [
        "#ff9a9e",
        "#fad0c4"
      ]
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, LiDAR",
        "primaryFeature": "48MP Fusion + 48MP Ultra Wide + 5x telephoto, Camera Control"
      },
      "battery": {
        "wirelessWatts": 25,
        "wiredWatts": 20,
        "capacity": "3582 mAh"
      },
      "display": {
        "type": "Super Retina XDR OLED (ProMotion)",
        "refreshHz": 120,
        "peakNits": 2000,
        "resolution": "2622x1206",
        "sizeInches": 6.3
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Titanium"
      },
      "performance": {
        "ramGb": 8,
        "benchmarkScore": null,
        "storageGb": 128,
        "chipset": "A18 Pro"
      }
    },
    "dimensions": {
      "widthMm": 71.5,
      "thicknessMm": 8.25,
      "weightGrams": 199,
      "heightMm": 149.6
    },
    "category": "phone",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "name": "iPhone 16 Pro"
  },
  {
    "id": "iphone-15",
    "specs": {
      "performance": {
        "chipset": "A16 Bionic",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "display": {
        "refreshHz": 60,
        "resolution": "2556x1179",
        "sizeInches": 6.1,
        "peakNits": 2000,
        "type": "Super Retina XDR OLED"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2), Wi-Fi 6, UWB",
        "primaryFeature": "48MP main, Dynamic Island"
      },
      "battery": {
        "wirelessWatts": 15,
        "wiredWatts": 20,
        "capacity": "3349 mAh"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      }
    },
    "dimensions": {
      "heightMm": 147.6,
      "widthMm": 71.6,
      "weightGrams": 171,
      "thicknessMm": 7.8
    },
    "category": "phone",
    "releaseYear": 2023,
    "visuals": {
      "screenWallpaperGradient": [
        "#f093fb",
        "#f5576c"
      ],
      "frameColor": "#bdb7b0",
      "lenses": 2,
      "backColor": "#f1d6d4"
    },
    "name": "iPhone 15",
    "priceInr": 79900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "brand": "Apple",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "iphone-15-pro",
    "releaseYear": 2023,
    "priceInr": 134900,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "specs": {
      "display": {
        "type": "Super Retina XDR OLED (ProMotion)",
        "refreshHz": 120,
        "resolution": "2556x1179",
        "peakNits": 2000,
        "sizeInches": 6.1
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Titanium"
      },
      "performance": {
        "chipset": "A17 Pro",
        "storageGb": 128,
        "benchmarkScore": null,
        "ramGb": 8
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 6E, LiDAR",
        "primaryFeature": "48MP main + 3x telephoto, Action button"
      },
      "battery": {
        "wiredWatts": 20,
        "wirelessWatts": 15,
        "capacity": "3274 mAh"
      }
    },
    "visuals": {
      "lenses": 3,
      "frameColor": "#6e6a66",
      "backColor": "#6e6a66",
      "screenWallpaperGradient": [
        "#fda085",
        "#f6d365"
      ]
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "category": "phone",
    "dimensions": {
      "heightMm": 146.6,
      "thicknessMm": 8.25,
      "widthMm": 70.6,
      "weightGrams": 187
    },
    "brand": "Apple",
    "name": "iPhone 15 Pro"
  },
  {
    "id": "iphone-14",
    "priceInr": 79900,
    "releaseYear": 2022,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "specs": {
      "display": {
        "resolution": "2532x1170",
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED",
        "peakNits": 1200,
        "refreshHz": 60
      },
      "performance": {
        "storageGb": 128,
        "benchmarkScore": null,
        "chipset": "A15 Bionic",
        "ramGb": 6
      },
      "connectivityAndExtras": {
        "primaryFeature": "Dual 12MP, Photonic Engine",
        "portsOrSensors": "Lightning, Wi-Fi 6, Crash Detection"
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum"
      },
      "battery": {
        "wiredWatts": 20,
        "capacity": "3279 mAh",
        "wirelessWatts": 15
      }
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "dimensions": {
      "widthMm": 71.5,
      "heightMm": 146.7,
      "weightGrams": 172,
      "thicknessMm": 7.8
    },
    "visuals": {
      "backColor": "#bda6d6",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "frameColor": "#a8adb5"
    },
    "brand": "Apple",
    "category": "phone",
    "name": "iPhone 14"
  },
  {
    "id": "iphone-14-pro",
    "specs": {
      "build": {
        "ip": "IP68",
        "frameMaterial": "Stainless steel"
      },
      "display": {
        "peakNits": 2000,
        "resolution": "2556x1179",
        "type": "Super Retina XDR OLED (ProMotion)",
        "sizeInches": 6.1,
        "refreshHz": 120
      },
      "battery": {
        "capacity": "3200 mAh",
        "wirelessWatts": 15,
        "wiredWatts": 20
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "A16 Bionic",
        "ramGb": 6,
        "storageGb": 128
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Lightning, Wi-Fi 6, LiDAR",
        "primaryFeature": "48MP main + 3x telephoto, Dynamic Island"
      }
    },
    "dimensions": {
      "widthMm": 71.5,
      "thicknessMm": 7.85,
      "heightMm": 147.5,
      "weightGrams": 206
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "category": "phone",
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "name": "iPhone 14 Pro",
    "priceInr": 129900,
    "brand": "Apple",
    "visuals": {
      "lenses": 3,
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "backColor": "#2b2a2e",
      "frameColor": "#3d3a38"
    },
    "releaseYear": 2022
  },
  {
    "id": "iphone-13",
    "priceInr": 79900,
    "name": "iPhone 13",
    "visuals": {
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#1f2430",
      "frameColor": "#9ea3ab",
      "lenses": 2
    },
    "specs": {
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP68"
      },
      "performance": {
        "ramGb": 4,
        "benchmarkScore": null,
        "storageGb": 128,
        "chipset": "A15 Bionic"
      },
      "battery": {
        "capacity": "3227 mAh",
        "wirelessWatts": 15,
        "wiredWatts": 20
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Lightning, Wi-Fi 6, MagSafe",
        "primaryFeature": "Dual 12MP, sensor-shift stabilisation"
      },
      "display": {
        "resolution": "2532x1170",
        "sizeInches": 6.1,
        "type": "Super Retina XDR OLED",
        "peakNits": 1200,
        "refreshHz": 60
      }
    },
    "brand": "Apple",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "dimensions": {
      "thicknessMm": 7.65,
      "weightGrams": 174,
      "widthMm": 71.5,
      "heightMm": 146.7
    },
    "category": "phone",
    "releaseYear": 2021,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/"
  },
  {
    "id": "iphone-13-pro",
    "brand": "Apple",
    "dimensions": {
      "heightMm": 146.7,
      "widthMm": 71.5,
      "thicknessMm": 7.65,
      "weightGrams": 204
    },
    "name": "iPhone 13 Pro",
    "category": "phone",
    "visuals": {
      "frameColor": "#8a97a6",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3,
      "backColor": "#6f8aa5"
    },
    "priceInr": 119900,
    "releaseYear": 2021,
    "sourceUrl": "https://www.apple.com/in/iphone/compare/",
    "specs": {
      "performance": {
        "storageGb": 128,
        "benchmarkScore": null,
        "chipset": "A15 Bionic",
        "ramGb": 6
      },
      "battery": {
        "wirelessWatts": 15,
        "wiredWatts": 20,
        "capacity": "3095 mAh"
      },
      "build": {
        "frameMaterial": "Stainless steel",
        "ip": "IP68"
      },
      "display": {
        "type": "Super Retina XDR OLED (ProMotion)",
        "peakNits": 1200,
        "resolution": "2532x1170",
        "refreshHz": 120,
        "sizeInches": 6.1
      },
      "connectivityAndExtras": {
        "primaryFeature": "Triple 12MP with 3x telephoto",
        "portsOrSensors": "Lightning, Wi-Fi 6, LiDAR"
      }
    },
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "google-pixel-11",
    "name": "Google Pixel 11",
    "specs": {
      "display": {
        "refreshHz": null,
        "sizeInches": 6.3,
        "resolution": null,
        "peakNits": 3000,
        "type": "Actua display"
      },
      "connectivityAndExtras": {
        "portsOrSensors": null,
        "primaryFeature": null
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "performance": {
        "ramGb": null,
        "chipset": "Google Tensor G6",
        "benchmarkScore": null,
        "storageGb": null
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": null,
        "wiredWatts": null
      }
    },
    "category": "phone",
    "priceInr": null,
    "updatedAt": "2026-12-12T08:17:44.473Z",
    "brand": "Google",
    "releaseYear": 2026,
    "dimensions": {
      "weightGrams": null,
      "thicknessMm": null,
      "widthMm": null,
      "heightMm": null
    },
    "visuals": {
      "lenses": 2,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#b8c3d1",
      "backColor": "#d1d5db"
    },
    "sourceUrl": "https://store.google.com/in/category/phones"
  },
  {
    "id": "google-pixel-11-pro",
    "brand": "Google",
    "category": "phone",
    "visuals": {
      "backColor": "#d1d5db",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3,
      "frameColor": "#b8c3d1"
    },
    "name": "Google Pixel 11 Pro",
    "dimensions": {
      "widthMm": null,
      "heightMm": null,
      "weightGrams": null,
      "thicknessMm": null
    },
    "sourceUrl": "https://store.google.com/in/category/phones",
    "priceInr": null,
    "updatedAt": "2026-12-12T08:17:44.473Z",
    "releaseYear": 2026,
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": null
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "Google Tensor G6",
        "ramGb": null,
        "storageGb": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "HiLight, up to 120x zoom",
        "portsOrSensors": null
      },
      "display": {
        "resolution": null,
        "type": "Super Actua display",
        "sizeInches": 6.3,
        "refreshHz": null,
        "peakNits": 3600
      }
    }
  },
  {
    "id": "google-pixel-11-pro-fold",
    "dimensions": {
      "widthMm": null,
      "thicknessMm": null,
      "weightGrams": null,
      "heightMm": null
    },
    "priceInr": null,
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#d1d5db",
      "lenses": 3,
      "frameColor": "#b8c3d1"
    },
    "brand": "Google",
    "updatedAt": "2026-12-12T08:17:44.473Z",
    "category": "phone",
    "releaseYear": 2026,
    "specs": {
      "display": {
        "refreshHz": null,
        "resolution": null,
        "type": "Super Actua and Super Actua Flex display",
        "sizeInches": 8,
        "peakNits": 3600
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "performance": {
        "storageGb": null,
        "ramGb": null,
        "chipset": "Google Tensor G6",
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": null,
        "primaryFeature": "HiLight"
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": null
      }
    },
    "sourceUrl": "https://store.google.com/in/category/phones",
    "name": "Google Pixel 11 Pro Fold"
  },
  {
    "id": "google-pixel-11-pro-xl",
    "sourceUrl": "https://store.google.com/in/category/phones",
    "specs": {
      "display": {
        "peakNits": 3600,
        "refreshHz": null,
        "sizeInches": 6.8,
        "type": "Super Actua display",
        "resolution": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "HiLight, up to 120x zoom",
        "portsOrSensors": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "performance": {
        "ramGb": null,
        "benchmarkScore": null,
        "storageGb": null,
        "chipset": "Google Tensor G6"
      },
      "battery": {
        "wiredWatts": null,
        "capacity": null,
        "wirelessWatts": null
      }
    },
    "dimensions": {
      "widthMm": null,
      "heightMm": null,
      "weightGrams": null,
      "thicknessMm": null
    },
    "priceInr": null,
    "updatedAt": "2026-12-12T08:17:44.473Z",
    "releaseYear": 2026,
    "category": "phone",
    "name": "Google Pixel 11 Pro XL",
    "brand": "Google",
    "visuals": {
      "backColor": "#d1d5db",
      "frameColor": "#b8c3d1",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    }
  },
  {
    "id": "oppo-a6-5g",
    "dimensions": {
      "widthMm": 78.5,
      "heightMm": 166.6,
      "weightGrams": 216,
      "thicknessMm": 8.6
    },
    "brand": "Oppo",
    "releaseYear": 2026,
    "category": "phone",
    "name": "A6 5G",
    "visuals": {
      "frameColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#d98a9b",
      "lenses": 2
    },
    "priceInr": null,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6-5g/specs/",
    "updatedAt": "2026-12-12T17:01:40.081Z",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 45
      },
      "performance": {
        "ramGb": 4,
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 6300",
        "storageGb": 128
      },
      "display": {
        "type": "LCD",
        "resolution": "1570x720",
        "peakNits": 1125,
        "sizeInches": 6.75,
        "refreshHz": 120
      }
    }
  },
  {
    "id": "oppo-a6-pro-5g",
    "dimensions": {
      "weightGrams": 216,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "heightMm": 166.6
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6-pro-5g/specs/",
    "specs": {
      "performance": {
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 8,
        "benchmarkScore": null
      },
      "display": {
        "type": "LCD",
        "refreshHz": 120,
        "resolution": "1570x720",
        "peakNits": 1125,
        "sizeInches": 6.75
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP69"
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 80
      }
    },
    "updatedAt": "2026-12-12T17:01:40.081Z",
    "category": "phone",
    "releaseYear": 2026,
    "priceInr": null,
    "name": "A6 Pro 5G",
    "brand": "Oppo",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#705849",
      "lenses": 2,
      "frameColor": "#705849"
    }
  },
  {
    "id": "oppo-a6c",
    "dimensions": {
      "thicknessMm": 9,
      "heightMm": 166.5,
      "weightGrams": 215,
      "widthMm": 78.2
    },
    "brand": "Oppo",
    "name": "A6c",
    "priceInr": null,
    "visuals": {
      "lenses": 1,
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#705849",
      "frameColor": "#705849"
    },
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6c/specs/",
    "specs": {
      "display": {
        "refreshHz": 120,
        "peakNits": 900,
        "type": "LCD",
        "sizeInches": 6.75,
        "resolution": "1570x720"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 15,
        "capacity": "7000 mAh"
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP camera, 5MP front, 15W charging, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.2, NFC, Fingerprint"
      },
      "performance": {
        "chipset": "UNISOC T7250",
        "storageGb": 64,
        "ramGb": 4,
        "benchmarkScore": null
      }
    },
    "releaseYear": 2026
  },
  {
    "id": "oppo-a6s-5g",
    "name": "A6s 5G",
    "category": "phone",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 5MP front, 45W SUPERVOOC, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "6500 mAh",
        "wiredWatts": 45
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      },
      "performance": {
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 6300",
        "benchmarkScore": null,
        "ramGb": 4
      },
      "display": {
        "type": "LCD",
        "sizeInches": 6.75,
        "refreshHz": 120,
        "resolution": "1570x720",
        "peakNits": 1125
      }
    },
    "visuals": {
      "frameColor": "#8a7ca8",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "backColor": "#8a7ca8",
      "lenses": 2
    },
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 212
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6s-5g/specs/",
    "brand": "Oppo",
    "releaseYear": 2026,
    "updatedAt": "2026-12-12T17:01:40.081Z",
    "priceInr": 18999
  },
  {
    "id": "oppo-f33-5g",
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "releaseYear": 2026,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f33-5g/specs/",
    "priceInr": 31999,
    "dimensions": {
      "thicknessMm": 8,
      "heightMm": 158.2,
      "weightGrams": 189,
      "widthMm": 75
    },
    "brand": "Oppo",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "capacity": "7000 mAh",
        "wiredWatts": 80
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "display": {
        "refreshHz": 120,
        "peakNits": 1400,
        "resolution": "2372x1080",
        "sizeInches": 6.57,
        "type": "AMOLED"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 128,
        "ramGb": 6,
        "chipset": "MediaTek Dimensity 6360 MAX"
      }
    },
    "category": "phone",
    "name": "F33 5G",
    "visuals": {
      "lenses": 2,
      "frameColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "backColor": "#eceff4"
    }
  },
  {
    "id": "oppo-f33-pro-5g",
    "dimensions": {
      "heightMm": 158.4,
      "widthMm": 75.2,
      "weightGrams": 194,
      "thicknessMm": 8.3
    },
    "releaseYear": 2026,
    "visuals": {
      "frameColor": "#5b6472",
      "backColor": "#5b6472",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ]
    },
    "category": "phone",
    "brand": "Oppo",
    "priceInr": 37999,
    "specs": {
      "battery": {
        "capacity": "7000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 80
      },
      "performance": {
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 6360 MAX",
        "benchmarkScore": null,
        "ramGb": 8
      },
      "display": {
        "type": "AMOLED",
        "resolution": "2372x1080",
        "sizeInches": 6.57,
        "peakNits": 1400,
        "refreshHz": 120
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "50MP dual camera, 50MP front, 80W SUPERVOOC, IP69K"
      }
    },
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "name": "F33 Pro 5G",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f33-pro-5g/specs/"
  },
  {
    "id": "oppo-f35-5g",
    "priceInr": null,
    "dimensions": {
      "thicknessMm": 8.8,
      "weightGrams": 205,
      "widthMm": 75.8,
      "heightMm": 159.1
    },
    "name": "F35 5G",
    "specs": {
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      },
      "display": {
        "peakNits": 1400,
        "sizeInches": 6.57,
        "type": "AMOLED flexible screen",
        "resolution": "2372x1080",
        "refreshHz": 120
      },
      "battery": {
        "capacity": "8000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 80
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 6360 MAX",
        "storageGb": 128,
        "ramGb": 6
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 50MP front, 80W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      }
    },
    "releaseYear": 2026,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f35-5g/specs/",
    "brand": "Oppo",
    "category": "phone",
    "visuals": {
      "lenses": 2,
      "backColor": "#d98a9b",
      "frameColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ]
    },
    "updatedAt": "2026-12-12T17:01:40.082Z"
  },
  {
    "id": "oppo-f35-pro-5g",
    "priceInr": 45999,
    "brand": "Oppo",
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "dimensions": {
      "weightGrams": 210,
      "thicknessMm": 8.4,
      "widthMm": 77.6,
      "heightMm": 162.6
    },
    "name": "F35 Pro 5G",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f35-pro-5g/specs/",
    "visuals": {
      "lenses": 2,
      "backColor": "#705849",
      "frameColor": "#705849",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ]
    },
    "category": "phone",
    "specs": {
      "display": {
        "resolution": "2772x1272",
        "sizeInches": 6.78,
        "peakNits": 1800,
        "type": "AMOLED flexible screen",
        "refreshHz": 144
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69K"
      },
      "battery": {
        "capacity": "8000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 80
      },
      "performance": {
        "ramGb": 6,
        "benchmarkScore": null,
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 7360 MAX"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "50MP dual camera, 50MP front, 80W SUPERVOOC, IP69K"
      }
    },
    "releaseYear": 2026
  },
  {
    "id": "oppo-find-x10",
    "name": "Find X10",
    "brand": "Oppo",
    "visuals": {
      "lenses": 3,
      "frameColor": "#d98a9b",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#d98a9b"
    },
    "releaseYear": 2026,
    "dimensions": {
      "widthMm": 74.3,
      "thicknessMm": 8.4,
      "weightGrams": 216,
      "heightMm": 156.5
    },
    "category": "phone",
    "priceInr": 139999,
    "updatedAt": "2026-12-12T17:01:40.083Z",
    "specs": {
      "battery": {
        "wiredWatts": 80,
        "capacity": "8000 mAh",
        "wirelessWatts": 50
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v6.2, NFC, Fingerprint",
        "primaryFeature": "200MP camera, 50MP front, 80W SUPERVOOC, IP69"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      },
      "performance": {
        "ramGb": 12,
        "chipset": "MediaTek Dimensity 9600M",
        "benchmarkScore": null,
        "storageGb": 256
      },
      "display": {
        "peakNits": 2000,
        "refreshHz": 144,
        "sizeInches": 6.59,
        "resolution": "2768x1272",
        "type": "AMOLED flexible screen"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x10/specs/"
  },
  {
    "id": "oppo-find-x10-pro-max",
    "priceInr": 199999,
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v6.2, NFC, Fingerprint",
        "primaryFeature": "200MP camera, 50MP front, 80W SUPERVOOC, IP69"
      },
      "performance": {
        "benchmarkScore": null,
        "ramGb": 12,
        "chipset": "MediaTek Dimensity 9600 Pro",
        "storageGb": 512
      },
      "battery": {
        "capacity": "8000 mAh",
        "wirelessWatts": 50,
        "wiredWatts": 80
      },
      "display": {
        "sizeInches": 6.78,
        "refreshHz": 144,
        "resolution": "2772x1272",
        "peakNits": 2000,
        "type": "AMOLED flexible screen"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      }
    },
    "name": "Find X10 Pro Max",
    "releaseYear": 2026,
    "updatedAt": "2026-12-12T17:01:40.083Z",
    "brand": "Oppo",
    "visuals": {
      "frameColor": "#6e737c",
      "lenses": 3,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#6e737c"
    },
    "dimensions": {
      "heightMm": 161.3,
      "widthMm": 76.6,
      "weightGrams": 233,
      "thicknessMm": 8.4
    },
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x10-pro-max/specs/"
  },
  {
    "id": "oppo-find-x9-ultra",
    "dimensions": {
      "weightGrams": 235,
      "heightMm": 163.2,
      "thicknessMm": 8.7,
      "widthMm": 77
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x9-ultra/specs/",
    "priceInr": 169999,
    "visuals": {
      "backColor": "#d97b48",
      "lenses": 3,
      "frameColor": "#d97b48",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ]
    },
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "brand": "Oppo",
    "releaseYear": 2026,
    "specs": {
      "display": {
        "peakNits": 1800,
        "resolution": "3168x1440",
        "type": "AMOLED",
        "refreshHz": 144,
        "sizeInches": 6.82
      },
      "performance": {
        "chipset": "Snapdragon 8 Elite Gen 5 Mobile Platform",
        "storageGb": 512,
        "ramGb": 12,
        "benchmarkScore": null
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v6.0, NFC, Fingerprint",
        "primaryFeature": "200MP camera, 50MP front, 100W SUPERVOOC, IP69"
      },
      "battery": {
        "wirelessWatts": 50,
        "wiredWatts": 100,
        "capacity": "7050 mAh"
      }
    },
    "category": "phone",
    "name": "Find X9 Ultra"
  },
  {
    "id": "oppo-find-x9s",
    "priceInr": 79999,
    "brand": "Oppo",
    "dimensions": {
      "widthMm": 73.9,
      "thicknessMm": 8,
      "weightGrams": 202,
      "heightMm": 157
    },
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v6.1, NFC, Fingerprint",
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC, IP69"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9500s",
        "storageGb": 256,
        "benchmarkScore": null,
        "ramGb": 12
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 80,
        "capacity": "7025 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      },
      "display": {
        "peakNits": 1800,
        "refreshHz": 120,
        "sizeInches": 6.59,
        "type": "AMOLED",
        "resolution": "2760x1256"
      }
    },
    "releaseYear": 2026,
    "visuals": {
      "lenses": 3,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "backColor": "#5b6472",
      "frameColor": "#5b6472"
    },
    "name": "Find X9s",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x9s/specs/",
    "category": "phone"
  },
  {
    "id": "oppo-k14-5g",
    "visuals": {
      "lenses": 2,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "backColor": "#7aa6d6",
      "frameColor": "#7aa6d6"
    },
    "releaseYear": 2026,
    "category": "phone",
    "brand": "Oppo",
    "priceInr": 17999,
    "updatedAt": "2026-12-12T17:01:40.081Z",
    "specs": {
      "performance": {
        "storageGb": 128,
        "ramGb": 6,
        "chipset": "MediaTek Dimensity 6300",
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "display": {
        "type": "LCD",
        "peakNits": 1125,
        "sizeInches": 6.75,
        "resolution": "1570x720",
        "refreshHz": 120
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": null
      }
    },
    "name": "K14 5G",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k14-5g/specs/",
    "dimensions": {
      "thicknessMm": 8.6,
      "widthMm": 78.5,
      "weightGrams": 216,
      "heightMm": 166.6
    }
  },
  {
    "id": "oppo-k14-lite",
    "priceInr": 16999,
    "name": "K14 Lite",
    "releaseYear": 2026,
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "capacity": "7000 mAh",
        "wiredWatts": 15
      },
      "build": {
        "ip": "IP64",
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP camera, 5MP front, 15W charging, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.2, NFC, Fingerprint"
      },
      "display": {
        "peakNits": 900,
        "refreshHz": 120,
        "type": "LCD",
        "resolution": "1570x720",
        "sizeInches": 6.75
      },
      "performance": {
        "storageGb": 64,
        "chipset": "UNISOC T7250",
        "benchmarkScore": null,
        "ramGb": 4
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k14-lite/specs/",
    "dimensions": {
      "widthMm": 78.2,
      "thicknessMm": 9,
      "heightMm": 166.5,
      "weightGrams": 215
    },
    "brand": "Oppo",
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "category": "phone",
    "visuals": {
      "frameColor": "#705849",
      "backColor": "#705849",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 1
    }
  },
  {
    "id": "oppo-k14-plus-5g",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k14-plus-5g/specs/",
    "category": "phone",
    "visuals": {
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "backColor": "#eceff4",
      "lenses": 2,
      "frameColor": "#eceff4"
    },
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "brand": "Oppo",
    "dimensions": {
      "heightMm": 162.6,
      "widthMm": 77.6,
      "thicknessMm": 8.4,
      "weightGrams": 207
    },
    "releaseYear": 2026,
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 45W SUPERVOOC, IP69K",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "display": {
        "refreshHz": 144,
        "sizeInches": 6.78,
        "peakNits": 1800,
        "type": "AMOLED flexible screen",
        "resolution": "2772x1272"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      },
      "performance": {
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 7360 MAX",
        "ramGb": 6,
        "benchmarkScore": null
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 45,
        "capacity": "8000 mAh"
      }
    },
    "name": "K14 Plus 5G",
    "priceInr": null
  },
  {
    "id": "oppo-k14x-5g",
    "visuals": {
      "frameColor": "#8a7ca8",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "backColor": "#8a7ca8"
    },
    "brand": "Oppo",
    "releaseYear": 2026,
    "priceInr": null,
    "name": "K14x 5G",
    "dimensions": {
      "heightMm": 166.6,
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 212
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k14x-5g/specs/",
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.081Z",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 5MP front, 45W SUPERVOOC, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, 3.5mm jack, Fingerprint"
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 45,
        "capacity": "6500 mAh"
      },
      "build": {
        "ip": "IP64",
        "frameMaterial": null
      },
      "display": {
        "type": "LCD",
        "refreshHz": 120,
        "resolution": "1570x720",
        "sizeInches": 6.75,
        "peakNits": 1125
      },
      "performance": {
        "storageGb": 64,
        "ramGb": 4,
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 6300"
      }
    }
  },
  {
    "id": "oppo-reno15-5g",
    "specs": {
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "performance": {
        "benchmarkScore": null,
        "ramGb": 8,
        "storageGb": 256,
        "chipset": "Qualcomm Snapdragon 7 Gen 4 Mobile Platform"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, Fingerprint",
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69"
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      },
      "display": {
        "peakNits": 1200,
        "refreshHz": 120,
        "sizeInches": 6.59,
        "type": "Corning® Gorilla® GG7i Glass+AMOLED",
        "resolution": "2760x1256"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno15/specs/",
    "dimensions": {
      "heightMm": 158,
      "widthMm": 74.8,
      "thicknessMm": 7.8,
      "weightGrams": 197
    },
    "updatedAt": "2026-12-12T17:01:40.081Z",
    "priceInr": 45999,
    "visuals": {
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "backColor": "#eceff4",
      "lenses": 3,
      "frameColor": "#eceff4"
    },
    "name": "Reno15 5G",
    "category": "phone",
    "releaseYear": 2026,
    "brand": "Oppo"
  },
  {
    "id": "oppo-reno15-pro-5g",
    "priceInr": 67999,
    "brand": "Oppo",
    "name": "Reno15 Pro 5G",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno15-pro/specs/",
    "specs": {
      "display": {
        "type": "Corning® Gorilla® Glass+AMOLED",
        "refreshHz": 120,
        "resolution": "2772x1272",
        "peakNits": 1800,
        "sizeInches": 6.78
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8450",
        "storageGb": 256,
        "ramGb": 12,
        "benchmarkScore": null
      },
      "battery": {
        "wiredWatts": 80,
        "capacity": "6500 mAh",
        "wirelessWatts": null
      }
    },
    "releaseYear": 2026,
    "category": "phone",
    "dimensions": {
      "heightMm": 161.3,
      "widthMm": 76.5,
      "weightGrams": 205,
      "thicknessMm": 7.7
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
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-reno15-pro-mini-5g",
    "dimensions": {
      "heightMm": 151.2,
      "weightGrams": 187,
      "widthMm": 72.4,
      "thicknessMm": 8
    },
    "category": "phone",
    "name": "Reno15 Pro Mini 5G",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "200MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint"
      },
      "battery": {
        "capacity": "6200 mAh",
        "wirelessWatts": null,
        "wiredWatts": 80
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8450",
        "storageGb": 256,
        "ramGb": 12,
        "benchmarkScore": null
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": "Aerospace-grade aluminium alloy"
      },
      "display": {
        "sizeInches": 6.32,
        "resolution": "2640x1216",
        "peakNits": 1800,
        "refreshHz": 120,
        "type": "Corning® Gorilla® Glass 7i+AMOLED"
      }
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3,
      "backColor": "#eceff4",
      "frameColor": "#eceff4"
    },
    "releaseYear": 2026,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno15-pro-mini/specs/",
    "brand": "Oppo",
    "updatedAt": "2026-12-12T17:01:40.081Z",
    "priceInr": 59999
  },
  {
    "id": "oppo-reno15c-5g",
    "releaseYear": 2026,
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "frameColor": "#d98a9b",
      "lenses": 3,
      "backColor": "#d98a9b"
    },
    "name": "Reno15c 5G",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.1, Fingerprint",
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69"
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "7000 mAh",
        "wiredWatts": 80
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": null
      },
      "display": {
        "peakNits": 1400,
        "refreshHz": 120,
        "resolution": "2372x1080",
        "sizeInches": 6.57,
        "type": "Corning® Gorilla® Glass+AMOLED"
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 6 Gen 1 Mobile Platform",
        "storageGb": 256,
        "ramGb": 8,
        "benchmarkScore": null
      }
    },
    "priceInr": 34999,
    "category": "phone",
    "brand": "Oppo",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno15c/specs/",
    "dimensions": {
      "widthMm": 74.9,
      "heightMm": 158.2,
      "weightGrams": 195,
      "thicknessMm": 8.1
    },
    "updatedAt": "2026-12-12T17:01:40.081Z"
  },
  {
    "id": "oppo-reno16-5g",
    "visuals": {
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3,
      "backColor": "#8a7ca8",
      "frameColor": "#8a7ca8"
    },
    "category": "phone",
    "brand": "Oppo",
    "dimensions": {
      "thicknessMm": 8.2,
      "weightGrams": 193,
      "heightMm": 151.2,
      "widthMm": 72.4
    },
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "releaseYear": 2026,
    "specs": {
      "display": {
        "resolution": "2640x1216",
        "type": "Crystal Guard+AMOLED",
        "sizeInches": 6.32,
        "refreshHz": 120,
        "peakNits": 1800
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69K"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69K"
      },
      "performance": {
        "storageGb": 128,
        "ramGb": 8,
        "benchmarkScore": null,
        "chipset": "Qualcomm Snapdragon 7 Gen 4 Mobile Platform"
      },
      "battery": {
        "wiredWatts": 80,
        "wirelessWatts": null,
        "capacity": "6700 mAh"
      }
    },
    "name": "Reno16 5G",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno16/specs/",
    "priceInr": 65999
  },
  {
    "id": "oppo-reno16c-5g",
    "brand": "Oppo",
    "priceInr": 52999,
    "dimensions": {
      "thicknessMm": 8.6,
      "weightGrams": 197,
      "widthMm": 74.9,
      "heightMm": 158.2
    },
    "name": "Reno16c 5G",
    "visuals": {
      "backColor": "#8a7ca8",
      "frameColor": "#8a7ca8",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3
    },
    "releaseYear": 2026,
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno16-c/specs/",
    "updatedAt": "2026-12-12T17:01:40.082Z",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "capacity": "7000 mAh",
        "wiredWatts": 80
      },
      "build": {
        "ip": "IP69K",
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69K"
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 7300-Energy",
        "storageGb": 128,
        "ramGb": 8
      },
      "display": {
        "peakNits": 1400,
        "refreshHz": 120,
        "type": "Crystal Guard+AMOLED",
        "sizeInches": 6.57,
        "resolution": "2372x1080"
      }
    }
  },
  {
    "id": "oppo-a5-5g",
    "visuals": {
      "frameColor": "#6a9e8b",
      "backColor": "#6a9e8b",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "updatedAt": "2026-12-12T17:01:40.073Z",
    "brand": "Oppo",
    "releaseYear": 2025,
    "name": "A5 5G",
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a5-5g/specs/",
    "priceInr": 15499,
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76.2,
      "weightGrams": 194,
      "thicknessMm": 7.9
    },
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP65",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, 3.5mm jack, Fingerprint"
      },
      "battery": {
        "capacity": "6000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 45
      },
      "performance": {
        "ramGb": 6,
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 6300",
        "benchmarkScore": null
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP65"
      },
      "display": {
        "type": "LCD",
        "resolution": "1604x720",
        "peakNits": 1000,
        "refreshHz": 120,
        "sizeInches": 6.67
      }
    }
  },
  {
    "id": "oppo-a5-pro-5g",
    "specs": {
      "display": {
        "resolution": "1604x720",
        "sizeInches": 6.67,
        "type": "LCD",
        "peakNits": 1000,
        "refreshHz": 120
      },
      "performance": {
        "storageGb": 128,
        "ramGb": 8,
        "chipset": "MediaTek Dimensity 6300",
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      },
      "battery": {
        "capacity": "5800 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      }
    },
    "priceInr": 17999,
    "releaseYear": 2025,
    "updatedAt": "2026-12-12T17:01:40.073Z",
    "visuals": {
      "frameColor": "#7aa6d6",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "backColor": "#7aa6d6",
      "lenses": 2
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a5-pro-5g/specs/",
    "name": "A5 Pro 5G",
    "brand": "Oppo",
    "category": "phone",
    "dimensions": {
      "thicknessMm": 7.8,
      "weightGrams": 194,
      "widthMm": 75.5,
      "heightMm": 164.8
    }
  },
  {
    "id": "oppo-a5x",
    "updatedAt": "2026-12-12T17:01:40.080Z",
    "category": "phone",
    "name": "A5x",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a5x/specs/",
    "releaseYear": 2025,
    "specs": {
      "battery": {
        "capacity": "6000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 45
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP65"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.0, Fingerprint",
        "primaryFeature": "32MP camera, 5MP front, 45W SUPERVOOC, IP65"
      },
      "performance": {
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null,
        "chipset": "Snapdragon 6s 4G Gen 1 Mobile Platform"
      },
      "display": {
        "refreshHz": 90,
        "type": "LCD",
        "peakNits": 1000,
        "sizeInches": 6.67,
        "resolution": "1604x720"
      }
    },
    "brand": "Oppo",
    "priceInr": null,
    "visuals": {
      "frameColor": "#2c4670",
      "lenses": 1,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "backColor": "#2c4670"
    },
    "dimensions": {
      "weightGrams": 193,
      "thicknessMm": 8,
      "widthMm": 76.2,
      "heightMm": 165.7
    }
  },
  {
    "id": "oppo-a5x-5g",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a5x-5g/specs/",
    "specs": {
      "battery": {
        "wiredWatts": 45,
        "wirelessWatts": null,
        "capacity": "6000 mAh"
      },
      "performance": {
        "benchmarkScore": null,
        "ramGb": 4,
        "chipset": "MediaTek Dimensity 6300",
        "storageGb": 64
      },
      "connectivityAndExtras": {
        "primaryFeature": "32MP camera, 5MP front, 45W SUPERVOOC, IP65",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, 3.5mm jack, Fingerprint"
      },
      "build": {
        "ip": "IP65",
        "frameMaterial": null
      },
      "display": {
        "refreshHz": 120,
        "sizeInches": 6.67,
        "resolution": "1604x720",
        "type": "LCD",
        "peakNits": 1000
      }
    },
    "releaseYear": 2025,
    "priceInr": 13999,
    "updatedAt": "2026-12-12T17:01:40.074Z",
    "visuals": {
      "backColor": "#eceff4",
      "frameColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 1
    },
    "category": "phone",
    "dimensions": {
      "thicknessMm": 8,
      "weightGrams": 194,
      "heightMm": 165.7,
      "widthMm": 76.2
    },
    "name": "A5x 5G",
    "brand": "Oppo"
  },
  {
    "id": "oppo-a6x",
    "priceInr": null,
    "brand": "Oppo",
    "releaseYear": 2025,
    "name": "A6x",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6x/specs/",
    "dimensions": {
      "widthMm": 78.5,
      "thicknessMm": 8.6,
      "weightGrams": 210,
      "heightMm": 166.6
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2,
      "backColor": "#6a9e8b",
      "frameColor": "#6a9e8b"
    },
    "updatedAt": "2026-12-12T17:01:40.080Z",
    "category": "phone",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "Wi-Fi 5, Bluetooth v5.0, NFC, Fingerprint",
        "primaryFeature": "13MP dual camera, 5MP front, IP64"
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon685 Mobile Platform",
        "benchmarkScore": null,
        "ramGb": 4,
        "storageGb": 64
      },
      "battery": {
        "capacity": "6500 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "display": {
        "resolution": "1570x720",
        "sizeInches": 6.75,
        "type": "LCD",
        "refreshHz": 120,
        "peakNits": 1125
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      }
    }
  },
  {
    "id": "oppo-a6x-5g",
    "dimensions": {
      "heightMm": 166.6,
      "thicknessMm": 8.6,
      "widthMm": 78.5,
      "weightGrams": 212
    },
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a6x-5g/specs/",
    "releaseYear": 2025,
    "updatedAt": "2026-12-12T17:01:40.080Z",
    "visuals": {
      "lenses": 1,
      "backColor": "#6a9e8b",
      "frameColor": "#6a9e8b",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ]
    },
    "specs": {
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "storageGb": 64,
        "ramGb": 4,
        "benchmarkScore": null
      },
      "display": {
        "resolution": "1570x720",
        "sizeInches": 6.75,
        "refreshHz": 120,
        "peakNits": 1125,
        "type": "LCD"
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP camera, 5MP front, 45W SUPERVOOC, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "6500 mAh",
        "wiredWatts": 45
      }
    },
    "name": "A6x 5G",
    "brand": "Oppo",
    "priceInr": null
  },
  {
    "id": "oppo-f29-5g",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f29-5g/specs/",
    "releaseYear": 2025,
    "brand": "Oppo",
    "visuals": {
      "lenses": 2,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "frameColor": "#7aa6d6",
      "backColor": "#7aa6d6"
    },
    "priceInr": 23999,
    "name": "F29 5G",
    "updatedAt": "2026-12-12T17:01:40.076Z",
    "category": "phone",
    "dimensions": {
      "heightMm": 161.6,
      "weightGrams": 185,
      "widthMm": 74.5,
      "thicknessMm": 7.7
    },
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 45,
        "capacity": "6500 mAh"
      },
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 45W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.1, Fingerprint"
      },
      "display": {
        "resolution": "2412x1080",
        "type": "AMOLED",
        "sizeInches": 6.7,
        "refreshHz": 120,
        "peakNits": 1200
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 6 Gen 1",
        "storageGb": 128,
        "benchmarkScore": null,
        "ramGb": 8
      }
    }
  },
  {
    "id": "oppo-f29-pro-5g",
    "category": "phone",
    "brand": "Oppo",
    "releaseYear": 2025,
    "visuals": {
      "lenses": 2,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#23272f",
      "backColor": "#23272f"
    },
    "priceInr": 27999,
    "updatedAt": "2026-12-12T17:01:40.076Z",
    "specs": {
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      },
      "display": {
        "resolution": "2412x1080",
        "sizeInches": 6.7,
        "peakNits": 1200,
        "refreshHz": 120,
        "type": "AMOLED"
      },
      "battery": {
        "wiredWatts": 80,
        "capacity": "6000 mAh",
        "wirelessWatts": null
      },
      "performance": {
        "storageGb": 128,
        "benchmarkScore": null,
        "ramGb": 8,
        "chipset": "MediaTek Dimensity 7300-Energy"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, Fingerprint"
      }
    },
    "dimensions": {
      "heightMm": 161.5,
      "weightGrams": 180,
      "widthMm": 74.9,
      "thicknessMm": 7.6
    },
    "name": "F29 Pro 5G",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f29-pro-5g/specs/"
  },
  {
    "id": "oppo-f31-5g",
    "updatedAt": "2026-12-12T17:01:40.080Z",
    "category": "phone",
    "visuals": {
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2,
      "frameColor": "#2c4670",
      "backColor": "#2c4670"
    },
    "releaseYear": 2025,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f31-5g/specs/",
    "dimensions": {
      "thicknessMm": 8,
      "heightMm": 158.2,
      "weightGrams": 185,
      "widthMm": 75
    },
    "brand": "Oppo",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.4, NFC, Fingerprint"
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": null
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "7000 mAh",
        "wiredWatts": 80
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 128,
        "ramGb": 8,
        "chipset": "MediaTek Dimensity 6300"
      },
      "display": {
        "type": "AGC DT-Star D+",
        "peakNits": 1400,
        "refreshHz": 120,
        "sizeInches": 6.57,
        "resolution": "2372x1080"
      }
    },
    "name": "F31 5G",
    "priceInr": 22999
  },
  {
    "id": "oppo-f31-pro-5g",
    "name": "F31 Pro 5G",
    "priceInr": 26999,
    "specs": {
      "performance": {
        "chipset": "MediaTek Dimensity 7300-Energy",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "7000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 80
      },
      "display": {
        "resolution": "2372x1080",
        "sizeInches": 6.57,
        "refreshHz": 120,
        "type": "AMOLED",
        "peakNits": 1400
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, Fingerprint"
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": "Aluminium alloy"
      }
    },
    "visuals": {
      "lenses": 2,
      "backColor": "#6e737c",
      "frameColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    },
    "brand": "Oppo",
    "updatedAt": "2026-12-12T17:01:40.080Z",
    "dimensions": {
      "widthMm": 75,
      "thicknessMm": 8,
      "heightMm": 158.2,
      "weightGrams": 191
    },
    "category": "phone",
    "releaseYear": 2025,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f31-pro-5g/specs/"
  },
  {
    "id": "oppo-f31-pro-plus-5g",
    "category": "phone",
    "brand": "Oppo",
    "name": "F31 Pro+ 5G",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f31-pro-plus-5g/specs/",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#d98a9b",
      "lenses": 2,
      "frameColor": "#d98a9b"
    },
    "dimensions": {
      "weightGrams": 195,
      "thicknessMm": 7.7,
      "heightMm": 163.1,
      "widthMm": 77.6
    },
    "releaseYear": 2025,
    "priceInr": 32999,
    "updatedAt": "2026-12-12T17:01:40.080Z",
    "specs": {
      "battery": {
        "wiredWatts": 80,
        "wirelessWatts": null,
        "capacity": "7000 mAh"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.2, Fingerprint"
      },
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      },
      "performance": {
        "storageGb": 256,
        "ramGb": 8,
        "benchmarkScore": null,
        "chipset": "Qualcomm Snapdragon 7 Gen 3 CPU @2.63GHz"
      },
      "display": {
        "resolution": "2800x1280",
        "type": "AMOLED (BOE Q10)",
        "sizeInches": 6.8,
        "refreshHz": 120,
        "peakNits": 1600
      }
    }
  },
  {
    "id": "oppo-find-x9",
    "dimensions": {
      "widthMm": 73.9,
      "weightGrams": 203,
      "heightMm": 157,
      "thicknessMm": 8
    },
    "priceInr": 74999,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x9/specs/",
    "name": "Find X9",
    "updatedAt": "2026-12-12T17:01:40.080Z",
    "specs": {
      "battery": {
        "wirelessWatts": 50,
        "capacity": "7025 mAh",
        "wiredWatts": 80
      },
      "performance": {
        "chipset": "MediaTek Dimensity 9500",
        "storageGb": 256,
        "ramGb": 12,
        "benchmarkScore": null
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Wi-Fi 7, Bluetooth v6.0, NFC, Fingerprint",
        "primaryFeature": "50MP camera, 32MP front, 80W SUPERVOOC, IP69"
      },
      "display": {
        "resolution": "2760x1256",
        "peakNits": 1800,
        "sizeInches": 6.59,
        "refreshHz": 120,
        "type": "AMOLED"
      }
    },
    "releaseYear": 2025,
    "visuals": {
      "frameColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3,
      "backColor": "#23272f"
    },
    "brand": "Oppo",
    "category": "phone"
  },
  {
    "id": "oppo-find-x9-pro",
    "priceInr": 109999,
    "dimensions": {
      "heightMm": 161.3,
      "widthMm": 76.5,
      "weightGrams": 224,
      "thicknessMm": 8.3
    },
    "visuals": {
      "frameColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3,
      "backColor": "#eceff4"
    },
    "brand": "Oppo",
    "releaseYear": 2025,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x9-pro/specs/",
    "specs": {
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      },
      "performance": {
        "ramGb": 16,
        "chipset": "MediaTek Dimensity 9500",
        "benchmarkScore": null,
        "storageGb": 512
      },
      "display": {
        "peakNits": 1800,
        "type": "AMOLED",
        "refreshHz": 120,
        "sizeInches": 6.78,
        "resolution": "2772x1272"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 7, Bluetooth v6.0, NFC, Fingerprint"
      },
      "battery": {
        "wiredWatts": 80,
        "wirelessWatts": 50,
        "capacity": "7500 mAh"
      }
    },
    "name": "Find X9 Pro",
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-k13-5g",
    "visuals": {
      "lenses": 2,
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#23272f"
    },
    "name": "K13 5G",
    "priceInr": 17999,
    "specs": {
      "battery": {
        "wiredWatts": 80,
        "capacity": "7000 mAh",
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 2, Fingerprint",
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP65"
      },
      "build": {
        "ip": "IP65",
        "frameMaterial": null
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 6 Gen 4",
        "storageGb": 128,
        "benchmarkScore": null,
        "ramGb": 8
      },
      "display": {
        "refreshHz": 120,
        "sizeInches": 6.67,
        "resolution": "2400x1080",
        "peakNits": 1200,
        "type": "Rigid AMOLED"
      }
    },
    "category": "phone",
    "brand": "Oppo",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k13-5g/specs/",
    "releaseYear": 2025,
    "updatedAt": "2026-12-12T17:01:40.078Z",
    "dimensions": {
      "widthMm": 76.1,
      "thicknessMm": 8.5,
      "heightMm": 163.2,
      "weightGrams": 208
    }
  },
  {
    "id": "oppo-k13-turbo-5g",
    "name": "K13 Turbo 5G",
    "priceInr": null,
    "brand": "Oppo",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k13-turbo/specs/",
    "updatedAt": "2026-12-12T17:01:40.080Z",
    "specs": {
      "display": {
        "resolution": "2800x1280",
        "type": "DT-Star D+, AMOLED (BOE B23)",
        "sizeInches": 6.8,
        "peakNits": 1600,
        "refreshHz": 120
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.4, Fingerprint",
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP66"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP66"
      },
      "battery": {
        "wiredWatts": 80,
        "capacity": "7000 mAh",
        "wirelessWatts": null
      },
      "performance": {
        "ramGb": 8,
        "benchmarkScore": null,
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 8450"
      }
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
    "releaseYear": 2025,
    "dimensions": {
      "heightMm": 162.8,
      "thicknessMm": 8.3,
      "weightGrams": 207,
      "widthMm": 77.2
    },
    "category": "phone"
  },
  {
    "id": "oppo-k13-turbo-pro-5g",
    "priceInr": null,
    "visuals": {
      "frameColor": "#5b6472",
      "backColor": "#5b6472",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "releaseYear": 2025,
    "brand": "Oppo",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k13-turbo-pro/specs/",
    "specs": {
      "battery": {
        "capacity": "7000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 80
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 7, Bluetooth v5.4, Fingerprint",
        "primaryFeature": "50MP dual camera, 16MP front, 80W SUPERVOOC, IP66"
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 8s Gen 4 Mobile Platform",
        "storageGb": 256,
        "ramGb": 8,
        "benchmarkScore": null
      },
      "display": {
        "peakNits": 1600,
        "type": "DT-Star D+, AMOLED (BOE B23)",
        "refreshHz": 120,
        "sizeInches": 6.8,
        "resolution": "2800x1280"
      },
      "build": {
        "ip": "IP66",
        "frameMaterial": null
      }
    },
    "dimensions": {
      "widthMm": 77.2,
      "thicknessMm": 8.3,
      "weightGrams": 208,
      "heightMm": 162.8
    },
    "category": "phone",
    "name": "K13 Turbo Pro 5G",
    "updatedAt": "2026-12-12T17:01:40.080Z"
  },
  {
    "id": "oppo-k13x-5g",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k13x-5g/specs/",
    "priceInr": 11999,
    "name": "K13x 5G",
    "updatedAt": "2026-12-12T17:01:40.078Z",
    "specs": {
      "display": {
        "type": "LCD",
        "refreshHz": 120,
        "peakNits": 1000,
        "sizeInches": 6.67,
        "resolution": "1604x720"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, Fingerprint",
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC, IP65"
      },
      "build": {
        "ip": "IP65",
        "frameMaterial": null
      },
      "battery": {
        "wiredWatts": 45,
        "wirelessWatts": null,
        "capacity": "6000 mAh"
      },
      "performance": {
        "ramGb": 4,
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 6300",
        "storageGb": 128
      }
    },
    "brand": "Oppo",
    "dimensions": {
      "heightMm": 165.7,
      "weightGrams": 194,
      "thicknessMm": 7.9,
      "widthMm": 76.2
    },
    "category": "phone",
    "releaseYear": 2025,
    "visuals": {
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ]
    }
  },
  {
    "id": "oppo-reno13-5g",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 80,
        "capacity": "5600 mAh"
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": "Aerospace-grade aluminium alloy"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8350",
        "benchmarkScore": null,
        "ramGb": 8,
        "storageGb": 128
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69"
      },
      "display": {
        "type": "AMOLED",
        "refreshHz": 120,
        "sizeInches": 6.59,
        "resolution": "2760x1256",
        "peakNits": 1200
      }
    },
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "dimensions": {
      "widthMm": 74.7,
      "heightMm": 157.9,
      "weightGrams": 181,
      "thicknessMm": 7.2
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno13/specs/",
    "category": "phone",
    "releaseYear": 2025,
    "priceInr": 37999,
    "name": "Reno13 5G",
    "brand": "Oppo",
    "visuals": {
      "backColor": "#eceff4",
      "lenses": 3,
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "frameColor": "#eceff4"
    }
  },
  {
    "id": "oppo-reno13-pro-5g",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3,
      "backColor": "#6e737c",
      "frameColor": "#6e737c"
    },
    "specs": {
      "display": {
        "peakNits": 1200,
        "refreshHz": 120,
        "sizeInches": 6.83,
        "type": "AMOLED",
        "resolution": "2800x1272"
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": "Aerospace-grade aluminium alloy"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 2, Bluetooth v5.4, NFC, Fingerprint"
      },
      "performance": {
        "storageGb": 256,
        "chipset": "MediaTek Dimensity 8350",
        "benchmarkScore": null,
        "ramGb": 12
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "5800 mAh",
        "wiredWatts": 80
      }
    },
    "category": "phone",
    "releaseYear": 2025,
    "dimensions": {
      "widthMm": 76.6,
      "thicknessMm": 7.6,
      "weightGrams": 195,
      "heightMm": 162.7
    },
    "priceInr": 49999,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno13-pro/specs/",
    "name": "Reno13 Pro 5G",
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "brand": "Oppo"
  },
  {
    "id": "oppo-reno14-5g",
    "dimensions": {
      "heightMm": 157.9,
      "widthMm": 74.7,
      "weightGrams": 187,
      "thicknessMm": 7.4
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno14/specs/",
    "visuals": {
      "backColor": "#eceff4",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3,
      "frameColor": "#eceff4"
    },
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "brand": "Oppo",
    "priceInr": 37999,
    "category": "phone",
    "specs": {
      "battery": {
        "wiredWatts": 80,
        "capacity": "6000 mAh",
        "wirelessWatts": null
      },
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, Fingerprint",
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69"
      },
      "performance": {
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 8350"
      },
      "display": {
        "sizeInches": 6.59,
        "resolution": "2760x1256",
        "type": "AMOLED",
        "peakNits": 1200,
        "refreshHz": 120
      }
    },
    "name": "Reno14 5G",
    "releaseYear": 2025
  },
  {
    "id": "oppo-reno14-pro-5g",
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "name": "Reno14 Pro 5G",
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno14-pro/specs/",
    "specs": {
      "build": {
        "frameMaterial": "Aerospace-grade aluminium alloy",
        "ip": "IP69"
      },
      "display": {
        "sizeInches": 6.83,
        "resolution": "2800x1272",
        "refreshHz": 120,
        "peakNits": 1200,
        "type": "AMOLED"
      },
      "performance": {
        "ramGb": 12,
        "chipset": "MediaTek Dimensity 8450",
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "wiredWatts": 80,
        "wirelessWatts": 50,
        "capacity": "6200 mAh"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 2, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC, IP69"
      }
    },
    "priceInr": 49999,
    "releaseYear": 2025,
    "brand": "Oppo",
    "visuals": {
      "backColor": "#eceff4",
      "frameColor": "#eceff4",
      "lenses": 3,
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ]
    },
    "dimensions": {
      "widthMm": 76.9,
      "weightGrams": 201,
      "thicknessMm": 7.5,
      "heightMm": 163.3
    }
  },
  {
    "id": "oppo-a3-5g",
    "name": "A3 5G",
    "updatedAt": "2026-12-12T17:01:40.072Z",
    "category": "phone",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "capacity": "5100 mAh",
        "wiredWatts": 45
      },
      "performance": {
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 6300"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint",
        "primaryFeature": "50MP camera, 5MP front, 45W SUPERVOOC, IP54"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      },
      "display": {
        "peakNits": 1000,
        "refreshHz": 120,
        "resolution": "1604x720",
        "type": "LCD",
        "sizeInches": 6.67
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a3-5g/specs/",
    "brand": "Oppo",
    "visuals": {
      "lenses": 1,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "frameColor": "#2c4670",
      "backColor": "#2c4670"
    },
    "releaseYear": 2024,
    "priceInr": null,
    "dimensions": {
      "heightMm": 165.7,
      "weightGrams": 187,
      "thicknessMm": 7.7,
      "widthMm": 76
    }
  },
  {
    "id": "oppo-a3-pro-5g",
    "dimensions": {
      "heightMm": 165.8,
      "thicknessMm": 7.7,
      "weightGrams": 186,
      "widthMm": 76.1
    },
    "name": "A3 Pro 5G",
    "category": "phone",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint",
        "primaryFeature": "50MP dual camera, 8MP front, 45W SUPERVOOC"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 8,
        "benchmarkScore": null,
        "storageGb": 128
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "5100 mAh",
        "wiredWatts": 45
      },
      "display": {
        "sizeInches": 6.67,
        "refreshHz": 120,
        "peakNits": 1000,
        "resolution": "1604x720",
        "type": "LCD"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "brand": "Oppo",
    "visuals": {
      "frameColor": "#23272f",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#23272f"
    },
    "priceInr": 17999,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a3-pro-5g/specs/",
    "releaseYear": 2024,
    "updatedAt": "2026-12-12T17:01:40.072Z"
  },
  {
    "id": "oppo-a3x",
    "priceInr": null,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a3x/specs/",
    "dimensions": {
      "thicknessMm": 7.7,
      "weightGrams": 186,
      "widthMm": 76.1,
      "heightMm": 165.8
    },
    "updatedAt": "2026-12-12T17:01:40.073Z",
    "brand": "Oppo",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 1,
      "frameColor": "#a82c38",
      "backColor": "#a82c38"
    },
    "specs": {
      "display": {
        "refreshHz": 90,
        "peakNits": 1000,
        "type": "LCD",
        "sizeInches": 6.67,
        "resolution": "1604x720"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      },
      "performance": {
        "ramGb": 4,
        "benchmarkScore": null,
        "storageGb": 64,
        "chipset": "Qualcomm Snapdragon 6s 4G Gen1"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, Fingerprint",
        "primaryFeature": "8MP camera, 5MP front, IP54"
      },
      "battery": {
        "wiredWatts": null,
        "capacity": "5100 mAh",
        "wirelessWatts": null
      }
    },
    "category": "phone",
    "name": "A3x",
    "releaseYear": 2024
  },
  {
    "id": "oppo-a3x-5g",
    "brand": "Oppo",
    "category": "phone",
    "name": "A3x 5G",
    "releaseYear": 2024,
    "specs": {
      "battery": {
        "capacity": "5100 mAh",
        "wirelessWatts": null,
        "wiredWatts": 45
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint",
        "primaryFeature": "8MP camera, 5MP front, 45W SUPERVOOC, IP54"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 64,
        "ramGb": 4,
        "chipset": "MediaTek Dimensity 6300"
      },
      "build": {
        "ip": "IP54",
        "frameMaterial": null
      },
      "display": {
        "type": "LCD",
        "resolution": "1604x720",
        "sizeInches": 6.67,
        "peakNits": 1000,
        "refreshHz": 120
      }
    },
    "priceInr": null,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a3x-5g/specs/",
    "dimensions": {
      "widthMm": 76,
      "heightMm": 165.7,
      "thicknessMm": 7.7,
      "weightGrams": 187
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#23272f",
      "lenses": 1,
      "frameColor": "#23272f"
    },
    "updatedAt": "2026-12-12T17:01:40.072Z"
  },
  {
    "id": "oppo-f27-5g",
    "visuals": {
      "frameColor": "#6a9e8b",
      "backColor": "#6a9e8b",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 2
    },
    "name": "F27 5G",
    "brand": "Oppo",
    "updatedAt": "2026-12-12T17:01:40.076Z",
    "dimensions": {
      "heightMm": 163.1,
      "weightGrams": 187,
      "thicknessMm": 7.8,
      "widthMm": 75.8
    },
    "priceInr": 22999,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f27-5g/specs/",
    "releaseYear": 2024,
    "category": "phone",
    "specs": {
      "display": {
        "peakNits": 2100,
        "refreshHz": 120,
        "resolution": "2400x1080",
        "type": "Flat OLED",
        "sizeInches": 6.67
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "storageGb": 128,
        "ramGb": 8,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 32MP front, 45W SUPERVOOC, IP64",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      },
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 45
      }
    }
  },
  {
    "id": "oppo-f27-pro-plus-5g",
    "releaseYear": 2024,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f27-pro-plus-5g/specs/",
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.076Z",
    "name": "F27 Pro+ 5G",
    "specs": {
      "display": {
        "refreshHz": 120,
        "resolution": "2412x1080",
        "type": "3D Curved AMOLED Screen",
        "sizeInches": 6.7,
        "peakNits": 950
      },
      "build": {
        "frameMaterial": "Aluminium alloy",
        "ip": "IP69"
      },
      "connectivityAndExtras": {
        "primaryFeature": "64MP dual camera, 8MP front, 67W SUPERVOOC, IP69",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 7050",
        "storageGb": 128,
        "ramGb": 8
      },
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 67
      }
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#d98a9b",
      "frameColor": "#d98a9b",
      "lenses": 2
    },
    "brand": "Oppo",
    "priceInr": 27999,
    "dimensions": {
      "heightMm": 162.7,
      "widthMm": 74.3,
      "thicknessMm": 7.9,
      "weightGrams": 177
    }
  },
  {
    "id": "oppo-find-x8",
    "releaseYear": 2024,
    "specs": {
      "performance": {
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 9400",
        "ramGb": 12,
        "storageGb": 256
      },
      "display": {
        "peakNits": 4500,
        "refreshHz": 120,
        "type": "AMOLED",
        "sizeInches": 6.59,
        "resolution": "2760x1256"
      },
      "battery": {
        "wirelessWatts": 50,
        "wiredWatts": 80,
        "capacity": "5630 mAh"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 6, NFC, Fingerprint"
      },
      "build": {
        "ip": "IP69",
        "frameMaterial": null
      }
    },
    "category": "phone",
    "priceInr": 69999,
    "name": "Find X8",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x8/specs/",
    "brand": "Oppo",
    "dimensions": {
      "weightGrams": 193,
      "heightMm": 157.4,
      "thicknessMm": 7.9,
      "widthMm": 74.3
    },
    "updatedAt": "2026-12-12T17:01:40.078Z",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "lenses": 3
    }
  },
  {
    "id": "oppo-find-x8-pro",
    "category": "phone",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP camera, 32MP front, 80W SUPERVOOC, IP69",
        "portsOrSensors": "Wi-Fi 7, NFC, Fingerprint"
      },
      "display": {
        "type": "AMOLED",
        "peakNits": 4500,
        "resolution": "2780x1264",
        "sizeInches": 6.78,
        "refreshHz": 120
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP69"
      },
      "battery": {
        "wirelessWatts": 50,
        "wiredWatts": 80,
        "capacity": "5910 mAh"
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 9400",
        "ramGb": 16,
        "storageGb": 512
      }
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3,
      "frameColor": "#23272f",
      "backColor": "#23272f"
    },
    "releaseYear": 2024,
    "dimensions": {
      "heightMm": 162.3,
      "widthMm": 76.7,
      "weightGrams": 215,
      "thicknessMm": 8.2
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-x/find-x8-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.077Z",
    "name": "Find X8 Pro",
    "brand": "Oppo",
    "priceInr": 99999
  },
  {
    "id": "oppo-k12x-5g",
    "brand": "Oppo",
    "priceInr": 12999,
    "visuals": {
      "lenses": 2,
      "frameColor": "#8a7ca8",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "backColor": "#8a7ca8"
    },
    "name": "K12x 5G",
    "releaseYear": 2024,
    "updatedAt": "2026-12-12T17:01:40.078Z",
    "dimensions": {
      "heightMm": 165.7,
      "widthMm": 76,
      "weightGrams": 186,
      "thicknessMm": 7.7
    },
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k12x-5g/specs/",
    "specs": {
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "display": {
        "peakNits": 1000,
        "type": "LCD",
        "refreshHz": 120,
        "resolution": "1604x720",
        "sizeInches": 6.67
      },
      "connectivityAndExtras": {
        "primaryFeature": "32MP dual camera, 8MP front, 45W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "battery": {
        "capacity": "5100 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "performance": {
        "storageGb": 128,
        "ramGb": 6,
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 6300"
      }
    }
  },
  {
    "id": "oppo-reno11-5g",
    "specs": {
      "battery": {
        "wiredWatts": 67,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "performance": {
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 7050",
        "benchmarkScore": null,
        "ramGb": 8
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, NFC, Fingerprint",
        "primaryFeature": "50MP triple camera, 32MP front, 67W SUPERVOOC"
      },
      "display": {
        "refreshHz": 120,
        "peakNits": 800,
        "resolution": "2412x1080",
        "type": "3D flexible AMOLED",
        "sizeInches": 6.7
      }
    },
    "releaseYear": 2024,
    "priceInr": 29999,
    "name": "Reno11 5G",
    "updatedAt": "2026-12-12T17:01:40.083Z",
    "dimensions": {
      "widthMm": 74.3,
      "weightGrams": 182,
      "thicknessMm": 7.9,
      "heightMm": 162.4
    },
    "category": "phone",
    "visuals": {
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3,
      "backColor": "#6a9e8b",
      "frameColor": "#6a9e8b"
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno11/specs/",
    "brand": "Oppo"
  },
  {
    "id": "oppo-reno11-pro-5g",
    "dimensions": {
      "weightGrams": 181,
      "thicknessMm": 7.6,
      "widthMm": 74.1,
      "heightMm": 162.4
    },
    "brand": "Oppo",
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.083Z",
    "specs": {
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "battery": {
        "capacity": "4600 mAh",
        "wirelessWatts": null,
        "wiredWatts": 80
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, NFC, Fingerprint"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 8200",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "display": {
        "peakNits": 950,
        "sizeInches": 6.7,
        "resolution": "2412x1080",
        "refreshHz": 120,
        "type": "AMOLED curved screen"
      }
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
    "priceInr": 39999,
    "name": "Reno11 Pro 5G",
    "releaseYear": 2024,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno11-pro/specs/"
  },
  {
    "id": "oppo-reno12-5g",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "frameColor": "#d98a9b",
      "backColor": "#d98a9b",
      "lenses": 3
    },
    "brand": "Oppo",
    "name": "Reno12 5G",
    "priceInr": 32999,
    "releaseYear": 2024,
    "dimensions": {
      "widthMm": 74.1,
      "heightMm": 161.4,
      "weightGrams": 177,
      "thicknessMm": 7.6
    },
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "category": "phone",
    "specs": {
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "performance": {
        "ramGb": 8,
        "storageGb": 256,
        "chipset": "MediaTek Dimensity 7300-Energy",
        "benchmarkScore": null
      },
      "display": {
        "peakNits": 600,
        "type": "3D Flexible AMOLED with two curved edges of equal height",
        "sizeInches": 6.7,
        "resolution": "2412x1080",
        "refreshHz": 120
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, NFC, Fingerprint"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno12/specs/"
  },
  {
    "id": "oppo-reno12-pro-5g",
    "name": "Reno12 Pro 5G",
    "priceInr": 36999,
    "dimensions": {
      "thicknessMm": 7.4,
      "widthMm": 74.8,
      "weightGrams": 180,
      "heightMm": 161.4
    },
    "specs": {
      "performance": {
        "chipset": "MediaTek Dimensity 7300-Energy",
        "storageGb": 256,
        "benchmarkScore": null,
        "ramGb": 12
      },
      "display": {
        "refreshHz": 120,
        "sizeInches": 6.7,
        "type": "Flexible AMOLED with four curved sides of equal height",
        "resolution": "2412x1080",
        "peakNits": 600
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 80,
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, NFC, Fingerprint",
        "primaryFeature": "50MP triple camera, 50MP front, 80W SUPERVOOC"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno12-pro/specs/",
    "brand": "Oppo",
    "visuals": {
      "frameColor": "#705849",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#705849",
      "lenses": 3
    },
    "releaseYear": 2024,
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "category": "phone"
  },
  {
    "id": "oppo-a18",
    "category": "phone",
    "releaseYear": 2023,
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    },
    "specs": {
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": null,
        "wiredWatts": null
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 64,
        "chipset": "MediaTek Helio G85",
        "ramGb": 4
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.3, 3.5mm jack, Fingerprint",
        "primaryFeature": "8MP dual camera, 5MP front, IP5X"
      },
      "display": {
        "sizeInches": 6.56,
        "type": "LCD",
        "resolution": "1612x720",
        "refreshHz": 60,
        "peakNits": 720
      },
      "build": {
        "ip": "IP5X",
        "frameMaterial": null
      }
    },
    "dimensions": {
      "widthMm": 75,
      "heightMm": 163.7,
      "weightGrams": 188,
      "thicknessMm": 8.16
    },
    "updatedAt": "2026-12-12T17:01:40.069Z",
    "brand": "Oppo",
    "name": "A18",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a18/specs/",
    "priceInr": null
  },
  {
    "id": "oppo-a78",
    "name": "A78",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2,
      "frameColor": "#23272f",
      "backColor": "#23272f"
    },
    "brand": "Oppo",
    "priceInr": 17499,
    "releaseYear": 2023,
    "dimensions": {
      "thicknessMm": 7.93,
      "heightMm": 160,
      "weightGrams": 180,
      "widthMm": 73.2
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a78/specs/",
    "specs": {
      "display": {
        "type": "AMOLED",
        "peakNits": 430,
        "sizeInches": 6.43,
        "resolution": "2400x1080",
        "refreshHz": 90
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 67W SUPERVOOC, IP54",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, 3.5mm jack, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      },
      "performance": {
        "storageGb": 128,
        "chipset": "Qualcomm Snapdragon 680",
        "ramGb": 8,
        "benchmarkScore": null
      },
      "battery": {
        "wiredWatts": 67,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      }
    },
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.075Z"
  },
  {
    "id": "oppo-a79-5g",
    "priceInr": 19999,
    "updatedAt": "2026-12-12T17:01:40.075Z",
    "visuals": {
      "frameColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2,
      "backColor": "#23272f"
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a79-5g/specs/",
    "brand": "Oppo",
    "dimensions": {
      "widthMm": 76,
      "thicknessMm": 7.99,
      "heightMm": 165.6,
      "weightGrams": 193
    },
    "releaseYear": 2023,
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 8MP front, 33W SUPERVOOC, IPX4",
        "portsOrSensors": "USB-C, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      },
      "display": {
        "peakNits": 680,
        "type": "LCD (LTPS)",
        "refreshHz": 60,
        "resolution": "2400x1080",
        "sizeInches": 6.72
      },
      "performance": {
        "chipset": "MT6833",
        "storageGb": 128,
        "benchmarkScore": null,
        "ramGb": 8
      },
      "build": {
        "ip": "IPX4",
        "frameMaterial": null
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "5000 mAh",
        "wiredWatts": 33
      }
    },
    "category": "phone",
    "name": "A79 5G"
  },
  {
    "id": "oppo-find-n2-flip",
    "updatedAt": "2026-12-12T17:01:40.077Z",
    "releaseYear": 2023,
    "brand": "Oppo",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-n/find-n2-flip/specs/",
    "priceInr": 89999,
    "name": "Find N2 Flip",
    "visuals": {
      "backColor": "#23272f",
      "frameColor": "#23272f",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    },
    "category": "phone",
    "dimensions": {
      "weightGrams": 191,
      "widthMm": 75.2,
      "heightMm": 166.2,
      "thicknessMm": 7.45
    },
    "specs": {
      "performance": {
        "storageGb": 256,
        "benchmarkScore": null,
        "chipset": "Dimensity 9000+",
        "ramGb": 8
      },
      "battery": {
        "wiredWatts": 44,
        "capacity": "4300 mAh",
        "wirelessWatts": null
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Bluetooth v5.3, NFC, Fingerprint",
        "primaryFeature": "50MP dual camera, 32MP front, 44W SUPERVOOC"
      },
      "display": {
        "refreshHz": 120,
        "peakNits": 500,
        "type": "AMOLED",
        "sizeInches": 6.8,
        "resolution": "2520x1080"
      }
    }
  },
  {
    "id": "oppo-find-n3-flip",
    "updatedAt": "2026-12-12T17:01:40.077Z",
    "category": "phone",
    "dimensions": {
      "thicknessMm": 7.8,
      "weightGrams": 198,
      "widthMm": 75.8,
      "heightMm": 166.4
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-find-n/find-n3-flip/specs/",
    "visuals": {
      "lenses": 3,
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "backColor": "#d6b67b",
      "frameColor": "#d6b67b"
    },
    "name": "Find N3 Flip",
    "specs": {
      "battery": {
        "wiredWatts": 44,
        "wirelessWatts": null,
        "capacity": "4300 mAh"
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 9200",
        "storageGb": 256,
        "ramGb": 12
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 44W SUPERVOOC",
        "portsOrSensors": "USB-C, Bluetooth v5.3, NFC, Fingerprint"
      },
      "display": {
        "refreshHz": 120,
        "peakNits": 500,
        "type": "AMOLED",
        "sizeInches": 6.8,
        "resolution": "2520x1080"
      }
    },
    "releaseYear": 2023,
    "brand": "Oppo",
    "priceInr": 94999
  },
  {
    "id": "oppo-reno10-5g",
    "visuals": {
      "backColor": "#6e737c",
      "frameColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "releaseYear": 2023,
    "brand": "Oppo",
    "priceInr": 32999,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno10/specs/",
    "name": "Reno10 5G",
    "dimensions": {
      "weightGrams": 185,
      "heightMm": 162.4,
      "thicknessMm": 7.9,
      "widthMm": 74.2
    },
    "updatedAt": "2026-12-12T17:01:40.078Z",
    "specs": {
      "battery": {
        "wiredWatts": 67,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "connectivityAndExtras": {
        "primaryFeature": "64MP triple camera, 32MP front, 67W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, NFC, Fingerprint"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 7050",
        "storageGb": 256,
        "benchmarkScore": null,
        "ramGb": 8
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "display": {
        "peakNits": 500,
        "resolution": "2412x1080",
        "sizeInches": 6.7,
        "refreshHz": 120,
        "type": "3D AMOLED"
      }
    },
    "category": "phone"
  },
  {
    "id": "oppo-reno10-pro-5g",
    "name": "Reno10 Pro 5G",
    "specs": {
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "display": {
        "sizeInches": 6.7,
        "refreshHz": 120,
        "resolution": "2412x1080",
        "peakNits": 500,
        "type": "3D AMOLED"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.2, NFC, Fingerprint"
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "4600 mAh",
        "wiredWatts": 80
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 256,
        "ramGb": 12,
        "chipset": "Qualcomm Snapdragon 778G (SDM778G)"
      }
    },
    "priceInr": 39999,
    "category": "phone",
    "brand": "Oppo",
    "releaseYear": 2023,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno10-pro/specs/",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#6e737c",
      "backColor": "#6e737c",
      "lenses": 3
    },
    "dimensions": {
      "heightMm": 162.3,
      "weightGrams": 185,
      "widthMm": 74.2,
      "thicknessMm": 7.9
    },
    "updatedAt": "2026-12-12T17:01:40.078Z"
  },
  {
    "id": "oppo-reno10-pro-plus-5g",
    "name": "Reno10 Pro+ 5G",
    "specs": {
      "display": {
        "peakNits": 500,
        "type": "3D AMOLED",
        "refreshHz": 120,
        "sizeInches": 6.74,
        "resolution": "2772x1240"
      },
      "performance": {
        "storageGb": 256,
        "benchmarkScore": null,
        "ramGb": 12,
        "chipset": "Snapdragon 8+ Gen 1 Mobile Platform"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 100W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, NFC, Fingerprint"
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "4700 mAh",
        "wiredWatts": 100
      }
    },
    "priceInr": 54999,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno10-pro-plus/specs/",
    "brand": "Oppo",
    "dimensions": {
      "widthMm": 74,
      "weightGrams": 194,
      "heightMm": 162.9,
      "thicknessMm": 8.28
    },
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.078Z",
    "releaseYear": 2023,
    "visuals": {
      "frameColor": "#6e737c",
      "lenses": 3,
      "backColor": "#6e737c",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    }
  },
  {
    "id": "oppo-reno8-t-5g",
    "dimensions": {
      "heightMm": 162.3,
      "thicknessMm": 7.7,
      "widthMm": 74.3,
      "weightGrams": 171
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#23272f",
      "lenses": 3,
      "frameColor": "#23272f"
    },
    "priceInr": 29999,
    "brand": "Oppo",
    "category": "phone",
    "specs": {
      "display": {
        "peakNits": 500,
        "type": "3D flexible OLED",
        "sizeInches": 6.7,
        "refreshHz": 120,
        "resolution": "2412x1080"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.1, Fingerprint",
        "primaryFeature": "108MP triple camera, 32MP front, 67W SUPERVOOC"
      },
      "performance": {
        "ramGb": 8,
        "chipset": "Qualcomm Snapdragon 695 (SDM 695)",
        "storageGb": 128,
        "benchmarkScore": null
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "battery": {
        "capacity": "4800 mAh",
        "wiredWatts": 67,
        "wirelessWatts": null
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno8-t-5g/specs/",
    "name": "Reno8 T 5G",
    "releaseYear": 2023,
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-a16e",
    "updatedAt": "2026-12-12T17:01:40.069Z",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "13MP camera, 5MP front, IPX4",
        "portsOrSensors": "Wi-Fi 2, Bluetooth v5.0, 3.5mm jack"
      },
      "battery": {
        "capacity": "4230 mAh",
        "wirelessWatts": null,
        "wiredWatts": null
      },
      "build": {
        "ip": "IPX4",
        "frameMaterial": null
      },
      "display": {
        "type": ": LCD",
        "sizeInches": 6.52,
        "peakNits": 480,
        "resolution": "1600x720",
        "refreshHz": 60
      },
      "performance": {
        "storageGb": 32,
        "chipset": "P22",
        "ramGb": 3,
        "benchmarkScore": null
      }
    },
    "dimensions": {
      "heightMm": 164,
      "widthMm": 75.4,
      "weightGrams": 175,
      "thicknessMm": 7.85
    },
    "priceInr": null,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a16e/specs/",
    "name": "A16e",
    "brand": "Oppo",
    "category": "phone",
    "visuals": {
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "backColor": "#eceff4",
      "lenses": 1,
      "frameColor": "#eceff4"
    },
    "releaseYear": 2022
  },
  {
    "id": "oppo-a57",
    "releaseYear": 2022,
    "dimensions": {
      "thicknessMm": 7.99,
      "weightGrams": 187,
      "widthMm": 75.03,
      "heightMm": 163.74
    },
    "name": "A57",
    "specs": {
      "display": {
        "type": "LCD (a-Si)",
        "peakNits": 600,
        "resolution": "1612x720",
        "refreshHz": 60,
        "sizeInches": 6.56
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP5X"
      },
      "performance": {
        "chipset": "MediaTek Helio G35",
        "benchmarkScore": null,
        "ramGb": 4,
        "storageGb": 64
      },
      "battery": {
        "wiredWatts": 33,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP dual camera, 8MP front, 33W SUPERVOOC, IP5X",
        "portsOrSensors": "USB-C, Bluetooth v5.3, 3.5mm jack, Fingerprint"
      }
    },
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.073Z",
    "priceInr": null,
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#23272f",
      "lenses": 2,
      "frameColor": "#23272f"
    },
    "brand": "Oppo",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a57/specs/"
  },
  {
    "id": "oppo-a76",
    "specs": {
      "performance": {
        "chipset": "Qualcomm Snapdragon 680",
        "benchmarkScore": null,
        "ramGb": 6,
        "storageGb": 128
      },
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 33
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "13MP dual camera, 8MP front, 33W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, NFC, 3.5mm jack, Fingerprint"
      },
      "display": {
        "resolution": "1612x720",
        "sizeInches": 6.56,
        "refreshHz": 90,
        "type": "LCD (A-Si)",
        "peakNits": 480
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a76/specs/",
    "priceInr": null,
    "updatedAt": "2026-12-12T17:01:40.075Z",
    "releaseYear": 2022,
    "name": "A76",
    "visuals": {
      "backColor": "#23272f",
      "frameColor": "#23272f",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    },
    "category": "phone",
    "brand": "Oppo",
    "dimensions": {
      "widthMm": 75.7,
      "thicknessMm": 8.4,
      "heightMm": 164.4,
      "weightGrams": 189
    }
  },
  {
    "id": "oppo-a77s",
    "name": "A77s",
    "brand": "Oppo",
    "dimensions": {
      "heightMm": 163.74,
      "thicknessMm": 7.99,
      "weightGrams": 187,
      "widthMm": 75.03
    },
    "category": "phone",
    "releaseYear": 2022,
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "backColor": "#d97b48",
      "lenses": 2,
      "frameColor": "#d97b48"
    },
    "priceInr": 17999,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a77s/specs/",
    "specs": {
      "battery": {
        "wiredWatts": 33,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Bluetooth v5.0, 3.5mm jack, Fingerprint",
        "primaryFeature": "50MP dual camera, 8MP front, 33W SUPERVOOC, IP5X"
      },
      "performance": {
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null,
        "chipset": "Qualcomm Snapdragon 680"
      },
      "display": {
        "peakNits": 600,
        "type": "LCD (a-Si)",
        "sizeInches": 6.56,
        "resolution": "1612x720",
        "refreshHz": 90
      },
      "build": {
        "ip": "IP5X",
        "frameMaterial": "Fiberglass leather"
      }
    },
    "updatedAt": "2026-12-12T17:01:40.075Z"
  },
  {
    "id": "oppo-a96",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-a/a96/specs/",
    "releaseYear": 2022,
    "priceInr": null,
    "dimensions": {
      "widthMm": 75.7,
      "heightMm": 164.4,
      "weightGrams": 191,
      "thicknessMm": 8.5
    },
    "updatedAt": "2026-12-12T17:01:40.075Z",
    "brand": "Oppo",
    "name": "A96",
    "specs": {
      "display": {
        "resolution": "2412x1080",
        "sizeInches": 6.59,
        "refreshHz": 90,
        "peakNits": 480,
        "type": "LCD (LTPS)"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP dual camera, 16MP front, 33W SUPERVOOC, IP5X",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, NFC, Fingerprint"
      },
      "performance": {
        "benchmarkScore": null,
        "ramGb": 8,
        "storageGb": 128,
        "chipset": "Qualcomm Snapdragon 680"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP5X"
      },
      "battery": {
        "wiredWatts": 33,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      }
    },
    "category": "phone",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2,
      "backColor": "#23272f",
      "frameColor": "#23272f"
    }
  },
  {
    "id": "oppo-f21-pro",
    "specs": {
      "performance": {
        "benchmarkScore": null,
        "chipset": "Snapdragon 680",
        "ramGb": 8,
        "storageGb": 128
      },
      "display": {
        "peakNits": 430,
        "refreshHz": 90,
        "sizeInches": 6.43,
        "resolution": "2400x1080",
        "type": "AMOLED"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.1, NFC, Fingerprint",
        "primaryFeature": "64MP triple camera, 32MP front, 33W SUPERVOOC, IPX4"
      },
      "build": {
        "frameMaterial": "Fiberglass leather",
        "ip": "IPX4"
      },
      "battery": {
        "wiredWatts": 33,
        "capacity": "4500 mAh",
        "wirelessWatts": null
      }
    },
    "priceInr": 22999,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f21-pro/specs/",
    "updatedAt": "2026-12-12T17:01:40.076Z",
    "dimensions": {
      "heightMm": 159.9,
      "widthMm": 73.2,
      "weightGrams": 175,
      "thicknessMm": 7.5
    },
    "releaseYear": 2022,
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3,
      "backColor": "#23272f",
      "frameColor": "#23272f"
    },
    "category": "phone",
    "name": "F21 Pro",
    "brand": "Oppo"
  },
  {
    "id": "oppo-f21-pro-5g",
    "priceInr": 26999,
    "visuals": {
      "lenses": 3,
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#23272f"
    },
    "brand": "Oppo",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-f/f21-pro-5g/specs/",
    "dimensions": {
      "heightMm": 159.9,
      "widthMm": 73.2,
      "thicknessMm": 7.5,
      "weightGrams": 173
    },
    "releaseYear": 2022,
    "specs": {
      "display": {
        "peakNits": 430,
        "refreshHz": 60,
        "type": "AMOLED",
        "sizeInches": 6.43,
        "resolution": "2400x1080"
      },
      "performance": {
        "chipset": "Qualcomm Snapdragon 695 (SDM695)",
        "benchmarkScore": null,
        "storageGb": 128,
        "ramGb": 8
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.1, 3.5mm jack, Fingerprint",
        "primaryFeature": "64MP triple camera, 16MP front, 33W SUPERVOOC, IPX4"
      },
      "battery": {
        "capacity": "4500 mAh",
        "wirelessWatts": null,
        "wiredWatts": 33
      },
      "build": {
        "ip": "IPX4",
        "frameMaterial": null
      }
    },
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.076Z",
    "name": "F21 Pro 5G"
  },
  {
    "id": "oppo-k10",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "lenses": 3
    },
    "dimensions": {
      "weightGrams": 189,
      "heightMm": 164.4,
      "thicknessMm": 8.4,
      "widthMm": 75.7
    },
    "priceInr": null,
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k10/specs/",
    "updatedAt": "2026-12-12T17:01:40.078Z",
    "brand": "Oppo",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 16MP front, 33W SUPERVOOC, IP5X",
        "portsOrSensors": "USB-C, Wi-Fi 5, Bluetooth v5.0, NFC, Fingerprint"
      },
      "display": {
        "resolution": "2412x1080",
        "type": "LCD (LTPS)",
        "sizeInches": 6.59,
        "refreshHz": 90,
        "peakNits": 480
      },
      "build": {
        "ip": "IP5X",
        "frameMaterial": null
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "Qualcomm Snapdragon 680",
        "ramGb": 6,
        "storageGb": 128
      },
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 33
      }
    },
    "category": "phone",
    "name": "K10",
    "releaseYear": 2022
  },
  {
    "id": "oppo-k10-5g",
    "brand": "Oppo",
    "updatedAt": "2026-12-12T17:01:40.078Z",
    "dimensions": {
      "thicknessMm": 7.99,
      "widthMm": 75.1,
      "weightGrams": 190,
      "heightMm": 163.8
    },
    "name": "K10 5G",
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-k/k10-5g/specs/",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2,
      "frameColor": "#23272f",
      "backColor": "#23272f"
    },
    "priceInr": 17499,
    "specs": {
      "display": {
        "resolution": "1612x720",
        "sizeInches": 6.56,
        "peakNits": 480,
        "type": "LCD(A-Si)",
        "refreshHz": 90
      },
      "build": {
        "frameMaterial": null,
        "ip": "IPX4"
      },
      "connectivityAndExtras": {
        "primaryFeature": "48MP dual camera, 8MP front, 33W SUPERVOOC, IPX4",
        "portsOrSensors": "USB-C, Bluetooth v5.3, Fingerprint"
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 33,
        "capacity": "5000 mAh"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 810",
        "storageGb": 128,
        "ramGb": 8,
        "benchmarkScore": null
      }
    },
    "releaseYear": 2022
  },
  {
    "id": "oppo-reno7-5g",
    "releaseYear": 2022,
    "priceInr": 28999,
    "specs": {
      "display": {
        "refreshHz": 90,
        "sizeInches": 6.4,
        "resolution": "2400x1080",
        "peakNits": 430,
        "type": "Rigid LTPS AMOLED"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 65,
        "wirelessWatts": null
      },
      "performance": {
        "chipset": "MediaTek Dimensity 900",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "32MP front, 65W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.2, Fingerprint"
      }
    },
    "dimensions": {
      "widthMm": 73.2,
      "heightMm": 160.6,
      "weightGrams": 173,
      "thicknessMm": 7.8
    },
    "visuals": {
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#23272f",
      "lenses": 2
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno7-5g/specs/",
    "name": "Reno7 5G",
    "brand": "Oppo",
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.079Z"
  },
  {
    "id": "oppo-reno7-pro-5g",
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "releaseYear": 2022,
    "brand": "Oppo",
    "category": "phone",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno7-pro-5g/specs/",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.2, NFC, Fingerprint",
        "primaryFeature": "50MP triple camera, 32MP front, 65W SUPERVOOC"
      },
      "performance": {
        "storageGb": 256,
        "benchmarkScore": null,
        "ramGb": 12,
        "chipset": "MediaTek Dimensity 1200-MAX"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "battery": {
        "capacity": "4500 mAh",
        "wiredWatts": 65,
        "wirelessWatts": null
      },
      "display": {
        "peakNits": 500,
        "sizeInches": 6.54,
        "resolution": "2400x1080",
        "type": "Soft AMOLED",
        "refreshHz": 90
      }
    },
    "visuals": {
      "lenses": 3,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#23272f",
      "frameColor": "#23272f"
    },
    "priceInr": 39999,
    "name": "Reno7 Pro 5G",
    "dimensions": {
      "widthMm": 73.2,
      "weightGrams": 180,
      "heightMm": 158.2,
      "thicknessMm": 7.5
    }
  },
  {
    "id": "oppo-reno8-5g",
    "priceInr": 29999,
    "releaseYear": 2022,
    "brand": "Oppo",
    "dimensions": {
      "weightGrams": 179,
      "thicknessMm": 7.67,
      "widthMm": 73.4,
      "heightMm": 160
    },
    "name": "Reno8 5G",
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno8-5g/specs/",
    "visuals": {
      "frameColor": "#23272f",
      "backColor": "#23272f",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "category": "phone",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC",
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 80,
        "capacity": "4500 mAh"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "performance": {
        "chipset": "MediaTek Dimensity 1300",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "display": {
        "refreshHz": 90,
        "resolution": "2400x1080",
        "peakNits": 800,
        "sizeInches": 6.4,
        "type": "AMOLED"
      }
    }
  },
  {
    "id": "oppo-reno8-pro-5g",
    "specs": {
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 8100-MAX",
        "storageGb": 256,
        "ramGb": 12
      },
      "display": {
        "refreshHz": 120,
        "sizeInches": 6.7,
        "resolution": "2412x1080",
        "peakNits": 950,
        "type": "Flexible AMOLED"
      },
      "battery": {
        "wiredWatts": 80,
        "capacity": "4500 mAh",
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C, Wi-Fi 6, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP triple camera, 32MP front, 80W SUPERVOOC"
      }
    },
    "sourceUrl": "https://www.oppo.com/in/smartphones/series-reno/reno8-pro-5g/specs/",
    "releaseYear": 2022,
    "dimensions": {
      "heightMm": 161.2,
      "widthMm": 74.2,
      "thicknessMm": 7.34,
      "weightGrams": 183
    },
    "category": "phone",
    "updatedAt": "2026-12-12T17:01:40.079Z",
    "name": "Reno8 Pro 5G",
    "priceInr": 45999,
    "brand": "Oppo",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#23272f",
      "frameColor": "#23272f",
      "lenses": 3
    }
  },
  {
    "id": "galaxy-a07-5g",
    "brand": "Samsung",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#4a4f59",
      "frameColor": "#4a4f59",
      "lenses": 2
    },
    "releaseYear": 2026,
    "name": "Galaxy A07 5G",
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "weightGrams": 199,
      "thicknessMm": 8.2
    },
    "priceInr": 22999,
    "category": "phone",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a07-5g-black-128gb-sm-a076bzkbins/",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": "6000 mAh"
      },
      "performance": {
        "ramGb": 4,
        "storageGb": 128,
        "benchmarkScore": null,
        "chipset": null
      },
      "build": {
        "ip": "IP54",
        "frameMaterial": null
      },
      "display": {
        "resolution": "720x1600",
        "peakNits": 800,
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "refreshHz": 120
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 120Hz display, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      }
    },
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a08-lte",
    "priceInr": 18499,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a08-dark-blue-64gb-sm-a085fdbdins/",
    "visuals": {
      "backColor": "#041e42",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "frameColor": "#041e42",
      "lenses": 2
    },
    "name": "Galaxy A08 LTE",
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "specs": {
      "performance": {
        "storageGb": 64,
        "benchmarkScore": null,
        "chipset": "MediaTek Helio G99+",
        "ramGb": 4
      },
      "battery": {
        "capacity": "6000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 25
      },
      "display": {
        "refreshHz": null,
        "peakNits": null,
        "sizeInches": 6.7,
        "resolution": "720x1600",
        "type": "PLS LCD"
      },
      "build": {
        "ip": "IP64",
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 2MP dual camera, 6000mAh battery"
      }
    },
    "brand": "Samsung",
    "category": "phone",
    "releaseYear": 2026,
    "dimensions": {
      "thicknessMm": 8,
      "widthMm": 77.4,
      "weightGrams": 197,
      "heightMm": 167.4
    }
  },
  {
    "id": "galaxy-a27-5g",
    "priceInr": 28999,
    "brand": "Samsung",
    "visuals": {
      "screenWallpaperGradient": [
        "#f093fb",
        "#f5576c"
      ],
      "backColor": "#3e4043",
      "frameColor": "#3e4043",
      "lenses": 3
    },
    "dimensions": {
      "thicknessMm": 7.8,
      "widthMm": 78.2,
      "heightMm": 162.4,
      "weightGrams": 200
    },
    "name": "Galaxy A27 5G",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a27-5g-black-128gb-sm-a276bzkdins/",
    "releaseYear": 2026,
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 120Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.1, Fingerprint"
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": "5000 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      },
      "display": {
        "refreshHz": 120,
        "type": "Super AMOLED",
        "peakNits": null,
        "sizeInches": 6.7,
        "resolution": "1080x2340"
      },
      "performance": {
        "chipset": "Snapdragon 6 Gen 3",
        "ramGb": 6,
        "storageGb": 128,
        "benchmarkScore": null
      }
    },
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "category": "phone"
  },
  {
    "id": "galaxy-a37-5g",
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "category": "phone",
    "releaseYear": 2026,
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a37-5g-awesome-charcoal-128gb-sm-a376ezadins/",
    "specs": {
      "build": {
        "frameMaterial": "Plastic",
        "ip": "IP68"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 8MP + 5MP triple camera, Awesome Intelligence",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "display": {
        "peakNits": null,
        "sizeInches": 6.7,
        "resolution": "1080x2340",
        "refreshHz": 120,
        "type": "Super AMOLED"
      },
      "performance": {
        "chipset": "Exynos 1480",
        "ramGb": 8,
        "benchmarkScore": null,
        "storageGb": 128
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      }
    },
    "name": "Galaxy A37 5G",
    "priceInr": 48999,
    "visuals": {
      "frameColor": "#525257",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#525257",
      "lenses": 3
    },
    "dimensions": {
      "heightMm": 162.9,
      "widthMm": 78.2,
      "thicknessMm": 7.4,
      "weightGrams": 196
    }
  },
  {
    "id": "galaxy-a57-5g",
    "releaseYear": 2026,
    "brand": "Samsung",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#c8d8eb",
      "frameColor": "#c8d8eb",
      "lenses": 3
    },
    "category": "phone",
    "priceInr": 63999,
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": "5000 mAh"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 5MP triple camera, 6.9mm slim, Awesome Intelligence",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6E, Bluetooth v6.0, Fingerprint"
      },
      "display": {
        "type": "Super AMOLED Plus",
        "peakNits": null,
        "resolution": "1080x2340",
        "refreshHz": 120,
        "sizeInches": 6.7
      },
      "build": {
        "frameMaterial": "Metal",
        "ip": "IP68"
      },
      "performance": {
        "ramGb": 8,
        "benchmarkScore": null,
        "storageGb": 256,
        "chipset": "Exynos 1680"
      }
    },
    "dimensions": {
      "widthMm": 76.8,
      "heightMm": 161.5,
      "thicknessMm": 6.9,
      "weightGrams": 179
    },
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "name": "Galaxy A57 5G",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a57-5g-awesome-icyblue-256gb-sm-a576blbfins/"
  },
  {
    "id": "galaxy-f08-lte",
    "brand": "Samsung",
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "name": "Galaxy F08 LTE",
    "priceInr": null,
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2,
      "backColor": "#041e42",
      "frameColor": "#041e42"
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f08-dark-blue-64gb-sm-e085fdbdins/",
    "releaseYear": 2026,
    "category": "phone",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "capacity": "6000 mAh",
        "wiredWatts": 25
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      },
      "performance": {
        "ramGb": 4,
        "chipset": "MediaTek Helio G99+",
        "storageGb": 64,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 2MP dual camera, 6000mAh battery"
      },
      "display": {
        "refreshHz": null,
        "resolution": "720x1600",
        "sizeInches": 6.7,
        "peakNits": null,
        "type": "PLS LCD"
      }
    },
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "weightGrams": 197,
      "thicknessMm": 8
    }
  },
  {
    "id": "galaxy-f70-5g",
    "specs": {
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 7.5mm slim, Exynos 1330"
      },
      "display": {
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 90,
        "peakNits": null,
        "sizeInches": 6.7
      },
      "performance": {
        "chipset": "Exynos 1330",
        "storageGb": 128,
        "ramGb": 4,
        "benchmarkScore": null
      },
      "battery": {
        "wiredWatts": 25,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      }
    },
    "priceInr": null,
    "visuals": {
      "frameColor": "#8b96c9",
      "lenses": 3,
      "backColor": "#8b96c9",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ]
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f70-5g-vivid-violet-128gb-sm-e176elvains/",
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.5,
      "weightGrams": 192
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "category": "phone",
    "releaseYear": 2026,
    "brand": "Samsung",
    "name": "Galaxy F70 5G"
  },
  {
    "id": "galaxy-f70-pro-5g",
    "brand": "Samsung",
    "priceInr": 39999,
    "dimensions": {
      "weightGrams": 206,
      "thicknessMm": 8.1,
      "heightMm": 162.4,
      "widthMm": 78.2
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f70-pro-5g-alpha-black-128gb-sm-e476bzkbins/",
    "visuals": {
      "frameColor": "#000000",
      "lenses": 3,
      "backColor": "#000000",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ]
    },
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "capacity": "6000 mAh",
        "wiredWatts": 45
      },
      "performance": {
        "chipset": "Snapdragon 6 Gen 3",
        "storageGb": 128,
        "ramGb": 6,
        "benchmarkScore": null
      },
      "display": {
        "resolution": "1080x2340",
        "sizeInches": 6.7,
        "refreshHz": 120,
        "type": "Super AMOLED",
        "peakNits": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.1, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery, 45W charging"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "category": "phone",
    "releaseYear": 2026,
    "name": "Galaxy F70 Pro 5G",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-f70e-5g",
    "category": "phone",
    "visuals": {
      "frameColor": "#749d8c",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "backColor": "#749d8c"
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "releaseYear": 2026,
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "weightGrams": 199,
      "thicknessMm": 8.2
    },
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f70e-5g-limelight-green-128gb-sm-e076blgains/",
    "name": "Galaxy F70e 5G",
    "specs": {
      "performance": {
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 6300",
        "benchmarkScore": null,
        "ramGb": 4
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 120Hz display, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "display": {
        "peakNits": 800,
        "sizeInches": 6.7,
        "resolution": "720x1600",
        "refreshHz": 120,
        "type": "PLS LCD"
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "6000 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      }
    },
    "priceInr": null
  },
  {
    "id": "galaxy-m08-lte",
    "category": "phone",
    "dimensions": {
      "weightGrams": 197,
      "widthMm": 77.4,
      "heightMm": 167.4,
      "thicknessMm": 8
    },
    "specs": {
      "battery": {
        "wiredWatts": 25,
        "wirelessWatts": null,
        "capacity": "6000 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP64"
      },
      "performance": {
        "storageGb": 64,
        "chipset": "MediaTek Helio G99+",
        "benchmarkScore": null,
        "ramGb": 4
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 2MP dual camera, 6000mAh battery"
      },
      "display": {
        "refreshHz": null,
        "peakNits": null,
        "type": "PLS LCD",
        "sizeInches": 6.7,
        "resolution": "720x1600"
      }
    },
    "visuals": {
      "frameColor": "#cbd3ea",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 2,
      "backColor": "#cbd3ea"
    },
    "releaseYear": 2026,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m08-silver-64gb-sm-m085fzsdins/",
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "name": "Galaxy M08 LTE",
    "brand": "Samsung",
    "priceInr": 16999
  },
  {
    "id": "galaxy-m17e-5g",
    "name": "Galaxy M17e 5G",
    "visuals": {
      "backColor": "#72b0bd",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "frameColor": "#72b0bd"
    },
    "brand": "Samsung",
    "category": "phone",
    "dimensions": {
      "widthMm": 77.4,
      "thicknessMm": 8.2,
      "heightMm": 167.4,
      "weightGrams": 199
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m17e-5g-blitz-blue-128gb-sm-m076blbains/",
    "releaseYear": 2026,
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 120Hz display, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "6000 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      },
      "display": {
        "type": "PLS LCD",
        "refreshHz": 120,
        "peakNits": null,
        "sizeInches": 6.7,
        "resolution": "720x1600"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "benchmarkScore": null,
        "storageGb": 128
      }
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "priceInr": 13999
  },
  {
    "id": "galaxy-m47-5g",
    "releaseYear": 2026,
    "category": "phone",
    "name": "Galaxy M47 5G",
    "visuals": {
      "backColor": "#1f9eaf",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3,
      "frameColor": "#1f9eaf"
    },
    "specs": {
      "display": {
        "refreshHz": 120,
        "resolution": "1080x2340",
        "peakNits": null,
        "sizeInches": 6.7,
        "type": "Super AMOLED"
      },
      "performance": {
        "ramGb": 6,
        "benchmarkScore": null,
        "chipset": "Snapdragon 6 Gen 3",
        "storageGb": 128
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.1, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery, 45W charging"
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "6000 mAh",
        "wiredWatts": 45
      }
    },
    "dimensions": {
      "widthMm": 78.2,
      "heightMm": 162.4,
      "thicknessMm": 8.1,
      "weightGrams": 206
    },
    "priceInr": 39999,
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m47-5g-blaze-blue-128gb-sm-m476blbbins/",
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-s26",
    "visuals": {
      "frameColor": "#6a5acd",
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "backColor": "#6a5acd",
      "lenses": 3
    },
    "brand": "Samsung",
    "priceInr": 87999,
    "releaseYear": 2026,
    "updatedAt": "2026-12-12T15:55:00.000Z",
    "category": "phone",
    "dimensions": {
      "weightGrams": 167,
      "thicknessMm": 7.2,
      "heightMm": 149.6,
      "widthMm": 71.7
    },
    "specs": {
      "display": {
        "type": "Dynamic AMOLED 2X",
        "refreshHz": 120,
        "resolution": "2340x1080",
        "peakNits": 2600,
        "sizeInches": 6.3
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Ambient Island, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, NFC, Fingerprint"
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Armor Aluminum"
      },
      "performance": {
        "chipset": "Exynos 2600",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "4300 mAh",
        "wiredWatts": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s26/specs/",
    "name": "Galaxy S26"
  },
  {
    "id": "galaxy-s26-fe",
    "dimensions": {
      "thicknessMm": 7.4,
      "weightGrams": 193,
      "widthMm": 76.9,
      "heightMm": 161.6
    },
    "category": "phone",
    "brand": "Samsung",
    "visuals": {
      "lenses": 3,
      "frameColor": "#bdcfce",
      "backColor": "#bdcfce",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ]
    },
    "name": "Galaxy S26 FE",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "priceInr": 79999,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s/galaxy-s26-fe-pistachio-256gb-sm-s741blgcins/",
    "specs": {
      "performance": {
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null,
        "chipset": "Exynos 2500"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6E, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "50MP + 12MP + 8MP triple camera, 12MP front, Galaxy AI"
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "peakNits": 2600,
        "refreshHz": 120,
        "resolution": "1080x2340",
        "sizeInches": 6.7
      },
      "battery": {
        "wirelessWatts": 15,
        "wiredWatts": 45,
        "capacity": "4900 mAh"
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Aluminum alloy"
      }
    },
    "releaseYear": 2026
  },
  {
    "id": "galaxy-s26-ultra",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s26-ultra/specs/",
    "specs": {
      "battery": {
        "wiredWatts": 60,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Armor Aluminum"
      },
      "performance": {
        "chipset": "Snapdragon 8 Elite Gen 5 for Galaxy",
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v6.0, UWB, Fingerprint",
        "primaryFeature": "200MP quad camera + 50MP periscope, S Pen, Privacy Display"
      },
      "display": {
        "peakNits": 2600,
        "type": "Dynamic AMOLED 2X",
        "sizeInches": 6.9,
        "refreshHz": 120,
        "resolution": "3120x1440"
      }
    },
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "visuals": {
      "lenses": 3,
      "backColor": "#686884",
      "frameColor": "#686884",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ]
    },
    "releaseYear": 2026,
    "name": "Galaxy S26 Ultra",
    "dimensions": {
      "thicknessMm": 7.9,
      "widthMm": 78.1,
      "weightGrams": 214,
      "heightMm": 163.6
    },
    "brand": "Samsung",
    "priceInr": 139999
  },
  {
    "id": "galaxy-s26-plus",
    "specs": {
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      },
      "display": {
        "resolution": "3120x1440",
        "sizeInches": 6.7,
        "refreshHz": 120,
        "type": "Dynamic AMOLED 2X",
        "peakNits": 2600
      },
      "battery": {
        "wiredWatts": null,
        "capacity": "4900 mAh",
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Ambient Island, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, UWB, NFC, Fingerprint"
      },
      "performance": {
        "ramGb": 12,
        "chipset": "Exynos 2600",
        "storageGb": 256,
        "benchmarkScore": null
      }
    },
    "priceInr": 119999,
    "releaseYear": 2026,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s26/specs/",
    "dimensions": {
      "thicknessMm": 7.3,
      "widthMm": 75.8,
      "weightGrams": 190,
      "heightMm": 158.4
    },
    "category": "phone",
    "name": "Galaxy S26+",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "brand": "Samsung",
    "visuals": {
      "lenses": 3,
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "frameColor": "#6a5acd",
      "backColor": "#6a5acd"
    }
  },
  {
    "id": "galaxy-z-flip8",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "category": "phone",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-flip8/specs/",
    "brand": "Samsung",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "lenses": 2,
      "frameColor": "#efc2e1",
      "backColor": "#efc2e1"
    },
    "specs": {
      "display": {
        "sizeInches": 6.9,
        "refreshHz": 120,
        "type": "Dynamic AMOLED 2X",
        "resolution": "2520x1080",
        "peakNits": 2600
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "6.9-inch foldable AMOLED + FlexWindow, 50MP dual camera, 180g"
      },
      "performance": {
        "chipset": "Exynos 2600 for Galaxy",
        "ramGb": 12,
        "benchmarkScore": null,
        "storageGb": 256
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "4300 mAh"
      },
      "build": {
        "ip": "IP48",
        "frameMaterial": "Armor Aluminum"
      }
    },
    "releaseYear": 2026,
    "name": "Galaxy Z Flip8",
    "dimensions": {
      "widthMm": 75.4,
      "weightGrams": 180,
      "heightMm": 166.9,
      "thicknessMm": 6.1
    },
    "priceInr": null
  },
  {
    "id": "galaxy-z-fold8",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-fold8/specs/",
    "releaseYear": 2026,
    "dimensions": {
      "widthMm": 161.4,
      "heightMm": 123.9,
      "thicknessMm": 4.5,
      "weightGrams": 201
    },
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "priceInr": 179999,
    "name": "Galaxy Z Fold8",
    "specs": {
      "build": {
        "ip": "IP48",
        "frameMaterial": "Armor Aluminum"
      },
      "display": {
        "refreshHz": 120,
        "type": "Dynamic AMOLED 2X",
        "resolution": "1848x2448",
        "peakNits": 3000,
        "sizeInches": 7.6
      },
      "battery": {
        "capacity": "4800 mAh",
        "wirelessWatts": null,
        "wiredWatts": null
      },
      "performance": {
        "benchmarkScore": null,
        "ramGb": 12,
        "storageGb": 256,
        "chipset": "Snapdragon 8 Elite Gen 5 for Galaxy"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v6.0, NFC, Fingerprint",
        "primaryFeature": "7.6-inch 4:3 foldable AMOLED, 201g lightweight, Flex Titanium"
      }
    },
    "brand": "Samsung",
    "category": "phone",
    "visuals": {
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "backColor": "#bcb7ca",
      "lenses": 2,
      "frameColor": "#bcb7ca"
    }
  },
  {
    "id": "galaxy-z-fold8-ultra",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "8.0-inch foldable AMOLED, 200MP triple camera, 4.1mm slim",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v6.0, UWB, Fingerprint"
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "build": {
        "ip": "IP48",
        "frameMaterial": "Armor Aluminum"
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "peakNits": 3000,
        "refreshHz": 120,
        "sizeInches": 8,
        "resolution": "2504x2256"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 256,
        "ramGb": 12,
        "chipset": "Snapdragon 8 Elite Gen 5 for Galaxy"
      }
    },
    "priceInr": 199999,
    "visuals": {
      "screenWallpaperGradient": [
        "#8e2de2",
        "#4a00e0"
      ],
      "backColor": "#4f4f5c",
      "frameColor": "#4f4f5c",
      "lenses": 3
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-fold8-ultra/specs/",
    "name": "Galaxy Z Fold8 Ultra",
    "dimensions": {
      "thicknessMm": 4.1,
      "widthMm": 143.2,
      "weightGrams": 215,
      "heightMm": 158.4
    },
    "releaseYear": 2026,
    "brand": "Samsung",
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-a06-5g",
    "specs": {
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "battery": {
        "wiredWatts": 25,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      },
      "build": {
        "ip": "IP54",
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 2MP dual camera, 12 5G bands"
      },
      "display": {
        "refreshHz": 90,
        "resolution": "720x1600",
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "peakNits": null
      }
    },
    "dimensions": {
      "thicknessMm": 8,
      "weightGrams": 191,
      "heightMm": 167.3,
      "widthMm": 77.3
    },
    "visuals": {
      "frameColor": "#cad9d3",
      "lenses": 2,
      "backColor": "#cad9d3",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ]
    },
    "priceInr": 10499,
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "category": "phone",
    "name": "Galaxy A06 5G",
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a06-5g-light-green-64gb-sm-a066blgdins/",
    "releaseYear": 2025
  },
  {
    "id": "galaxy-a07",
    "name": "Galaxy A07",
    "releaseYear": 2025,
    "priceInr": 13499,
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": "5000 mAh"
      },
      "performance": {
        "storageGb": 64,
        "chipset": "MediaTek Helio G99",
        "ramGb": 4,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 2MP dual camera, 7.6mm slim design, 6 OS upgrades"
      },
      "build": {
        "ip": "IP54",
        "frameMaterial": null
      },
      "display": {
        "sizeInches": 6.7,
        "resolution": "720x1600",
        "refreshHz": null,
        "peakNits": null,
        "type": "PLS LCD"
      }
    },
    "brand": "Samsung",
    "visuals": {
      "lenses": 2,
      "backColor": "#4a4f59",
      "frameColor": "#4a4f59",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ]
    },
    "dimensions": {
      "weightGrams": 184,
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 7.6
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a07-black-64gb-sm-a075fzkdins/",
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a17-5g",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a17-5g-black-128gb-sm-a176bzklins/",
    "brand": "Samsung",
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "priceInr": 29999,
    "name": "Galaxy A17 5G",
    "dimensions": {
      "thicknessMm": 7.5,
      "weightGrams": 192,
      "widthMm": 77.9,
      "heightMm": 164.4
    },
    "visuals": {
      "lenses": 3,
      "frameColor": "#404145",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#404145"
    },
    "category": "phone",
    "releaseYear": 2025,
    "specs": {
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      },
      "performance": {
        "ramGb": 6,
        "storageGb": 128,
        "chipset": null,
        "benchmarkScore": null
      },
      "display": {
        "resolution": "1080x2340",
        "type": "Super AMOLED",
        "sizeInches": 6.7,
        "peakNits": null,
        "refreshHz": 90
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, Gorilla Glass Victus, Gemini Live",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      }
    }
  },
  {
    "id": "galaxy-a26-5g",
    "specs": {
      "display": {
        "peakNits": null,
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "refreshHz": 120
      },
      "performance": {
        "ramGb": 6,
        "chipset": "Exynos 1380",
        "storageGb": 128,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 8MP + 2MP triple camera, 120Hz Super AMOLED",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP67"
      },
      "battery": {
        "wiredWatts": 25,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      }
    },
    "visuals": {
      "lenses": 3,
      "frameColor": "#bce5df",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "backColor": "#bce5df"
    },
    "priceInr": 22999,
    "releaseYear": 2025,
    "dimensions": {
      "heightMm": 164,
      "weightGrams": 200,
      "widthMm": 77.5,
      "thicknessMm": 7.7
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a26-5g-mint-128gb-sm-a266blgmins/",
    "category": "phone",
    "name": "Galaxy A26 5G",
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "brand": "Samsung"
  },
  {
    "id": "galaxy-a36-5g",
    "visuals": {
      "backColor": "#c6cce7",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "lenses": 3,
      "frameColor": "#c6cce7"
    },
    "dimensions": {
      "thicknessMm": 7.4,
      "widthMm": 78.2,
      "weightGrams": 195,
      "heightMm": 162.9
    },
    "name": "Galaxy A36 5G",
    "specs": {
      "display": {
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "refreshHz": 120,
        "resolution": "1080x2340",
        "peakNits": 1200
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.4, Fingerprint",
        "primaryFeature": "50MP + 8MP + 5MP triple camera, Awesome Intelligence"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP67"
      },
      "performance": {
        "benchmarkScore": null,
        "ramGb": 8,
        "chipset": "Snapdragon 6 Gen 3",
        "storageGb": 128
      },
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      }
    },
    "priceInr": null,
    "category": "phone",
    "releaseYear": 2025,
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a36-5g-awesome-lavender-128gb-sm-a366elvjins/",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-a56-5g",
    "category": "phone",
    "specs": {
      "display": {
        "resolution": "1080x2340",
        "sizeInches": 6.7,
        "refreshHz": 120,
        "peakNits": 1200,
        "type": "Super AMOLED"
      },
      "build": {
        "ip": "IP67",
        "frameMaterial": "Metal"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 5MP triple camera, Awesome Intelligence",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "battery": {
        "wiredWatts": null,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      },
      "performance": {
        "storageGb": 128,
        "ramGb": 8,
        "benchmarkScore": null,
        "chipset": "Exynos 1580"
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a56-5g-awesome-graphite-128gb-sm-a566ezkzins/",
    "visuals": {
      "frameColor": "#53565a",
      "backColor": "#53565a",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "releaseYear": 2025,
    "name": "Galaxy A56 5G",
    "dimensions": {
      "weightGrams": 198,
      "thicknessMm": 7.4,
      "widthMm": 77.5,
      "heightMm": 162.2
    },
    "brand": "Samsung",
    "priceInr": null
  },
  {
    "id": "galaxy-f06-5g",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f06-bahama-blue-64gb-sm-e066bzbdins/",
    "specs": {
      "performance": {
        "storageGb": 64,
        "ramGb": 4,
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 6300"
      },
      "battery": {
        "wiredWatts": 25,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, Dimensity 6300 5G",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "display": {
        "resolution": "720x1600",
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "peakNits": null,
        "refreshHz": 90
      }
    },
    "category": "phone",
    "dimensions": {
      "thicknessMm": 8,
      "weightGrams": 191,
      "heightMm": 167.4,
      "widthMm": 77.4
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 2,
      "backColor": "#7ab7dc",
      "frameColor": "#7ab7dc"
    },
    "priceInr": 9499,
    "releaseYear": 2025,
    "name": "Galaxy F06 5G",
    "brand": "Samsung"
  },
  {
    "id": "galaxy-f07",
    "category": "phone",
    "visuals": {
      "backColor": "#304e53",
      "frameColor": "#304e53",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ]
    },
    "name": "Galaxy F07",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": "5000 mAh"
      },
      "display": {
        "peakNits": null,
        "refreshHz": null,
        "sizeInches": 6.7,
        "type": "PLS LCD",
        "resolution": "720x1600"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 2MP dual camera, 7.6mm slim, Helio G99"
      },
      "performance": {
        "storageGb": 64,
        "chipset": "MediaTek Helio G99",
        "benchmarkScore": null,
        "ramGb": 4
      },
      "build": {
        "ip": "IP54",
        "frameMaterial": null
      }
    },
    "dimensions": {
      "heightMm": 167.4,
      "widthMm": 77.4,
      "thicknessMm": 7.6,
      "weightGrams": 184
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f07-green-64gb-sm-e075fzgdins/",
    "priceInr": null,
    "releaseYear": 2025
  },
  {
    "id": "galaxy-f16-5g",
    "dimensions": {
      "heightMm": 164.4,
      "weightGrams": 191,
      "widthMm": 77.9,
      "thicknessMm": 7.9
    },
    "category": "phone",
    "releaseYear": 2025,
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f16-5g-blue-128gb-sm-e166pzbdins/",
    "specs": {
      "display": {
        "refreshHz": 90,
        "resolution": "1080x2340",
        "sizeInches": 6.7,
        "peakNits": null,
        "type": "Super AMOLED"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 128,
        "ramGb": 4,
        "chipset": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 90Hz Super AMOLED"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      }
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "visuals": {
      "backColor": "#006ebc",
      "lenses": 3,
      "frameColor": "#006ebc",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    },
    "name": "Galaxy F16 5G",
    "priceInr": null
  },
  {
    "id": "galaxy-f17-5g",
    "specs": {
      "performance": {
        "ramGb": 4,
        "chipset": "Exynos 1330",
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "wiredWatts": 25,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 7.5mm slim, Gorilla Glass Victus"
      },
      "build": {
        "ip": "IP54",
        "frameMaterial": null
      },
      "display": {
        "refreshHz": 90,
        "peakNits": 1100,
        "sizeInches": 6.7,
        "resolution": "1080x2340",
        "type": "Super AMOLED"
      }
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "priceInr": null,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f17-5g-black-128gb-sm-e176bzkains/",
    "releaseYear": 2025,
    "visuals": {
      "backColor": "#404145",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "frameColor": "#404145",
      "lenses": 3
    },
    "category": "phone",
    "name": "Galaxy F17 5G",
    "dimensions": {
      "thicknessMm": 7.5,
      "weightGrams": 192,
      "heightMm": 164.4,
      "widthMm": 77.9
    },
    "brand": "Samsung"
  },
  {
    "id": "galaxy-f36-5g",
    "category": "phone",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 8MP + 2MP triple camera, Circle to Search, 120Hz Super AMOLED"
      },
      "battery": {
        "wiredWatts": 25,
        "capacity": "5000 mAh",
        "wirelessWatts": null
      },
      "display": {
        "peakNits": null,
        "refreshHz": 120,
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "resolution": "1080x2340"
      },
      "performance": {
        "chipset": null,
        "benchmarkScore": null,
        "storageGb": 128,
        "ramGb": 6
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      }
    },
    "dimensions": {
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.7,
      "weightGrams": 197
    },
    "releaseYear": 2025,
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "name": "Galaxy F36 5G",
    "visuals": {
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ],
      "frameColor": "#d85f67",
      "backColor": "#d85f67",
      "lenses": 3
    },
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f36-5g-coral-red-128gb-sm-e366bzrbins/",
    "priceInr": null
  },
  {
    "id": "galaxy-f56-5g",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 45,
        "capacity": "5000 mAh"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "display": {
        "resolution": "1080x2340",
        "sizeInches": 6.7,
        "type": "Super AMOLED Plus",
        "refreshHz": 120,
        "peakNits": 1200
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 8MP + 2MP triple camera, 7.2mm slim, glass back"
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": null,
        "ramGb": 8,
        "storageGb": 128
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f56-5g-green-128gb-sm-e566bzgains/",
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "visuals": {
      "frameColor": "#1c6c78",
      "lenses": 3,
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "backColor": "#1c6c78"
    },
    "releaseYear": 2025,
    "priceInr": 25999,
    "name": "Galaxy F56 5G",
    "brand": "Samsung",
    "dimensions": {
      "heightMm": 162,
      "widthMm": 77.3,
      "thicknessMm": 7.2,
      "weightGrams": 180
    }
  },
  {
    "id": "galaxy-m06-5g",
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m06-5g-blazing-black-64gb-sm-m066bzkdins/",
    "releaseYear": 2025,
    "dimensions": {
      "thicknessMm": 8,
      "weightGrams": 191,
      "heightMm": 167.4,
      "widthMm": 77.4
    },
    "priceInr": null,
    "category": "phone",
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 25,
        "capacity": "5000 mAh"
      },
      "performance": {
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4,
        "storageGb": 64,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 2MP dual camera, Dimensity 6300 5G"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "display": {
        "type": "PLS LCD",
        "resolution": "720x1600",
        "sizeInches": 6.7,
        "peakNits": null,
        "refreshHz": 90
      }
    },
    "name": "Galaxy M06 5G",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#3d3f49",
      "frameColor": "#3d3f49",
      "lenses": 2
    }
  },
  {
    "id": "galaxy-m07",
    "category": "phone",
    "releaseYear": 2025,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m07-black-64gb-sm-m075fzkdins/",
    "visuals": {
      "backColor": "#211e16",
      "frameColor": "#211e16",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ]
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "dimensions": {
      "weightGrams": 184,
      "widthMm": 77.4,
      "thicknessMm": 7.6,
      "heightMm": 167.4
    },
    "brand": "Samsung",
    "specs": {
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP54"
      },
      "performance": {
        "ramGb": 4,
        "benchmarkScore": null,
        "storageGb": 64,
        "chipset": "MediaTek Helio G99"
      },
      "display": {
        "refreshHz": null,
        "peakNits": null,
        "type": "PLS LCD",
        "sizeInches": 6.7,
        "resolution": "720x1600"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 7.6mm slim, Helio G99",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      }
    },
    "name": "Galaxy M07",
    "priceInr": null
  },
  {
    "id": "galaxy-m16-5g",
    "priceInr": null,
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "releaseYear": 2025,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m16-5g-black-128gb-sm-m166pzkdins/",
    "name": "Galaxy M16 5G",
    "specs": {
      "display": {
        "resolution": "1080x2340",
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "peakNits": null,
        "refreshHz": 90
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 6300",
        "ramGb": 4
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 90Hz Super AMOLED"
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": "5000 mAh"
      }
    },
    "dimensions": {
      "heightMm": 164.4,
      "thicknessMm": 7.9,
      "widthMm": 77.9,
      "weightGrams": 191
    },
    "brand": "Samsung",
    "visuals": {
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#484754",
      "frameColor": "#484754",
      "lenses": 3
    },
    "category": "phone"
  },
  {
    "id": "galaxy-m17-5g",
    "dimensions": {
      "weightGrams": 192,
      "heightMm": 164.4,
      "widthMm": 77.9,
      "thicknessMm": 7.5
    },
    "visuals": {
      "frameColor": "#c9c9c8",
      "lenses": 3,
      "backColor": "#c9c9c8",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    },
    "name": "Galaxy M17 5G",
    "specs": {
      "build": {
        "ip": "IP54",
        "frameMaterial": null
      },
      "display": {
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "sizeInches": 6.7,
        "refreshHz": 90,
        "peakNits": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 7.5mm slim, Gorilla Glass Victus"
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "Exynos 1330",
        "ramGb": 4,
        "storageGb": 128
      },
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 25
      }
    },
    "priceInr": 22999,
    "category": "phone",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m17-5g-moonlight-silver-128gb-sm-m176bzsains/",
    "brand": "Samsung",
    "releaseYear": 2025,
    "updatedAt": "2026-12-12T16:04:26.662Z"
  },
  {
    "id": "galaxy-m36-5g",
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "visuals": {
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "backColor": "#749d8c",
      "frameColor": "#749d8c",
      "lenses": 3
    },
    "dimensions": {
      "weightGrams": 197,
      "heightMm": 164.4,
      "thicknessMm": 7.7,
      "widthMm": 77.9
    },
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m36-5g-serene-green-128gb-sm-m366blgbins/",
    "specs": {
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "performance": {
        "ramGb": 6,
        "benchmarkScore": null,
        "chipset": null,
        "storageGb": 128
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, Circle to Search, Gemini Live",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      },
      "display": {
        "refreshHz": 120,
        "peakNits": null,
        "type": "Super AMOLED",
        "sizeInches": 6.7,
        "resolution": "1080x2340"
      }
    },
    "releaseYear": 2025,
    "priceInr": 16499,
    "name": "Galaxy M36 5G"
  },
  {
    "id": "galaxy-m56-5g",
    "visuals": {
      "backColor": "#cad9d3",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 3,
      "frameColor": "#cad9d3"
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m-light-green-128gb-sm-m566blgains/",
    "brand": "Samsung",
    "priceInr": null,
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "dimensions": {
      "widthMm": 77.3,
      "thicknessMm": 7.2,
      "heightMm": 162,
      "weightGrams": 180
    },
    "specs": {
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 45,
        "wirelessWatts": null
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": null,
        "ramGb": 8,
        "storageGb": 128
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "display": {
        "sizeInches": 6.7,
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1200,
        "type": "Super AMOLED Plus"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP OIS triple camera, 7.2mm slim, Gorilla Glass Victus+",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint"
      }
    },
    "name": "Galaxy M56 5G",
    "category": "phone",
    "releaseYear": 2025
  },
  {
    "id": "galaxy-s25",
    "visuals": {
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "lenses": 3,
      "frameColor": "#1f305e",
      "backColor": "#1f305e"
    },
    "category": "phone",
    "brand": "Samsung",
    "releaseYear": 2025,
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, NFC, Fingerprint"
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "sizeInches": 6.2,
        "peakNits": 2600,
        "resolution": "2340x1080",
        "refreshHz": 120
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": "4000 mAh"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      },
      "performance": {
        "chipset": "Snapdragon 8 Elite for Galaxy",
        "storageGb": 256,
        "benchmarkScore": null,
        "ramGb": 12
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s25/specs/",
    "name": "Galaxy S25",
    "dimensions": {
      "heightMm": 146.9,
      "widthMm": 70.5,
      "thicknessMm": 7.2,
      "weightGrams": 162
    },
    "priceInr": 80999,
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s25-edge",
    "visuals": {
      "backColor": "#c3c7cc",
      "frameColor": "#c3c7cc",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 2
    },
    "category": "phone",
    "brand": "Samsung",
    "releaseYear": 2025,
    "name": "Galaxy S25 Edge",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "dimensions": {
      "thicknessMm": 5.8,
      "weightGrams": 163,
      "widthMm": 75.6,
      "heightMm": 158.2
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s25-edge/specs/",
    "priceInr": 109999,
    "specs": {
      "display": {
        "refreshHz": 120,
        "sizeInches": 6.7,
        "resolution": "3120x1440",
        "type": "Dynamic AMOLED 2X",
        "peakNits": null
      },
      "build": {
        "frameMaterial": "Titanium",
        "ip": "IP68"
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP + 12MP dual camera, 5.8mm slim titanium design",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, UWB, NFC, Fingerprint"
      },
      "performance": {
        "storageGb": 256,
        "ramGb": 12,
        "benchmarkScore": null,
        "chipset": "Snapdragon 8 Elite for Galaxy"
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "3900 mAh",
        "wiredWatts": null
      }
    }
  },
  {
    "id": "galaxy-s25-fe",
    "releaseYear": 2025,
    "specs": {
      "battery": {
        "wirelessWatts": 15,
        "wiredWatts": 45,
        "capacity": "4900 mAh"
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Armor Aluminum"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint",
        "primaryFeature": "50MP + 12MP + 8MP triple camera, 12MP front, Galaxy AI"
      },
      "performance": {
        "chipset": "Exynos 2400",
        "ramGb": 8,
        "storageGb": 128,
        "benchmarkScore": null
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "peakNits": null,
        "resolution": "1080x2340",
        "refreshHz": 120,
        "sizeInches": 6.7
      }
    },
    "priceInr": 59999,
    "visuals": {
      "lenses": 3,
      "backColor": "#202226",
      "frameColor": "#202226",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ]
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s/galaxy-s25-fe-jetblack-128gb-sm-s731bzkbins/",
    "category": "phone",
    "name": "Galaxy S25 FE",
    "brand": "Samsung",
    "dimensions": {
      "widthMm": 76.6,
      "thicknessMm": 7.4,
      "heightMm": 161.3,
      "weightGrams": 190
    },
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-s25-ultra",
    "releaseYear": 2025,
    "brand": "Samsung",
    "dimensions": {
      "widthMm": 77.6,
      "thicknessMm": 8.2,
      "heightMm": 162.8,
      "weightGrams": 218
    },
    "category": "phone",
    "specs": {
      "build": {
        "frameMaterial": "Titanium",
        "ip": "IP68"
      },
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": 15,
        "wiredWatts": 45
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "resolution": "3120x1440",
        "sizeInches": 6.9,
        "peakNits": 2600,
        "refreshHz": 120
      },
      "performance": {
        "ramGb": 12,
        "chipset": "Snapdragon 8 Elite for Galaxy",
        "benchmarkScore": null,
        "storageGb": 256
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP quad camera + 50MP periscope, S Pen",
        "portsOrSensors": "USB-C, Wi-Fi 7, Ultrasonic fingerprint"
      }
    },
    "name": "Galaxy S25 Ultra",
    "priceInr": 129999,
    "sourceUrl": "https://www.samsung.com/in/smartphones/",
    "visuals": {
      "backColor": "#6b7280",
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "frameColor": "#8f939a",
      "lenses": 3
    },
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "galaxy-s25-plus",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "category": "phone",
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s25/specs/",
    "dimensions": {
      "weightGrams": 190,
      "thicknessMm": 7.3,
      "widthMm": 75.8,
      "heightMm": 158.4
    },
    "name": "Galaxy S25+",
    "visuals": {
      "frameColor": "#a8c1d8",
      "backColor": "#a8c1d8",
      "lenses": 3,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ]
    },
    "releaseYear": 2025,
    "priceInr": 99999,
    "specs": {
      "performance": {
        "chipset": "Snapdragon 8 Elite for Galaxy",
        "storageGb": 256,
        "ramGb": 12,
        "benchmarkScore": null
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": null,
        "capacity": "4900 mAh"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, UWB, NFC, Fingerprint"
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      },
      "display": {
        "peakNits": 2600,
        "resolution": "3120x1440",
        "refreshHz": 120,
        "type": "Dynamic AMOLED 2X",
        "sizeInches": 6.7
      }
    }
  },
  {
    "id": "galaxy-z-flip7",
    "specs": {
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "4300 mAh"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 256,
        "chipset": null,
        "ramGb": 12
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "6.9-inch foldable AMOLED + 4.1-inch FlexWindow, 50MP dual camera"
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "resolution": "2520x1080",
        "peakNits": 2600,
        "refreshHz": 120,
        "sizeInches": 6.9
      }
    },
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "category": "phone",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-flip7/specs/",
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#3c5b8a",
      "lenses": 2,
      "frameColor": "#3c5b8a"
    },
    "dimensions": {
      "weightGrams": 188,
      "thicknessMm": 6.5,
      "heightMm": 166.7,
      "widthMm": 75.2
    },
    "priceInr": 109999,
    "name": "Galaxy Z Flip7",
    "releaseYear": 2025,
    "brand": "Samsung"
  },
  {
    "id": "galaxy-z-flip7-fe",
    "dimensions": {
      "weightGrams": 187,
      "widthMm": 71.9,
      "thicknessMm": 6.9,
      "heightMm": 165.1
    },
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-flip7-fe/specs/",
    "category": "phone",
    "visuals": {
      "lenses": 2,
      "frameColor": "#212721",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#212721"
    },
    "name": "Galaxy Z Flip7 FE",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "priceInr": null,
    "releaseYear": 2025,
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "capacity": "4000 mAh",
        "wiredWatts": null
      },
      "performance": {
        "ramGb": 8,
        "benchmarkScore": null,
        "chipset": null,
        "storageGb": 128
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "6.7-inch foldable AMOLED + FlexWindow, 50MP dual camera"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "peakNits": 2600,
        "refreshHz": 120,
        "sizeInches": 6.7,
        "resolution": "2640x1080"
      }
    }
  },
  {
    "id": "galaxy-z-fold7",
    "dimensions": {
      "heightMm": 158.4,
      "thicknessMm": 4.2,
      "widthMm": 143.2,
      "weightGrams": 215
    },
    "brand": "Samsung",
    "visuals": {
      "frameColor": "#3c5b8a",
      "lenses": 3,
      "screenWallpaperGradient": [
        "#2563eb",
        "#06b6d4"
      ],
      "backColor": "#3c5b8a"
    },
    "priceInr": 174999,
    "name": "Galaxy Z Fold7",
    "releaseYear": 2025,
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "category": "phone",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-fold7/specs/",
    "specs": {
      "display": {
        "peakNits": 2600,
        "sizeInches": 8,
        "resolution": "2184x1968",
        "type": "Dynamic AMOLED 2X",
        "refreshHz": 120
      },
      "performance": {
        "ramGb": 12,
        "chipset": "Snapdragon 8 Elite for Galaxy",
        "storageGb": 256,
        "benchmarkScore": null
      },
      "battery": {
        "wiredWatts": null,
        "capacity": "4400 mAh",
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, Bluetooth v5.4, NFC, Fingerprint",
        "primaryFeature": "8.0-inch foldable AMOLED, 200MP triple camera, 4.2mm slim fold"
      },
      "build": {
        "ip": null,
        "frameMaterial": "Armor Aluminum"
      }
    }
  },
  {
    "id": "galaxy-a06",
    "category": "phone",
    "specs": {
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "battery": {
        "wiredWatts": 25,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "display": {
        "peakNits": null,
        "refreshHz": null,
        "type": "PLS LCD",
        "sizeInches": 6.7,
        "resolution": "720x1600"
      },
      "performance": {
        "storageGb": 64,
        "chipset": null,
        "ramGb": 4,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 2MP dual camera, 5000mAh battery"
      }
    },
    "visuals": {
      "backColor": "#d5e0ea",
      "lenses": 2,
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "frameColor": "#d5e0ea"
    },
    "releaseYear": 2024,
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "dimensions": {
      "weightGrams": 189,
      "thicknessMm": 8,
      "widthMm": 77.3,
      "heightMm": 167.3
    },
    "name": "Galaxy A06",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a06-light-blue-64gb-sm-a065flbdins/",
    "priceInr": null,
    "brand": "Samsung"
  },
  {
    "id": "galaxy-a16-5g",
    "dimensions": {
      "thicknessMm": 7.9,
      "heightMm": 164.4,
      "weightGrams": 192,
      "widthMm": 77.9
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a16-5g-blue-black-128gb-sm-a166pzkbins/",
    "category": "phone",
    "brand": "Samsung",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "priceInr": null,
    "specs": {
      "build": {
        "ip": "IP54",
        "frameMaterial": null
      },
      "display": {
        "resolution": "1080x2340",
        "sizeInches": 6.7,
        "type": "Super AMOLED",
        "peakNits": null,
        "refreshHz": 90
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
      "performance": {
        "benchmarkScore": null,
        "chipset": null,
        "ramGb": 6,
        "storageGb": 128
      }
    },
    "visuals": {
      "lenses": 3,
      "backColor": "#444e5a",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "frameColor": "#444e5a"
    },
    "releaseYear": 2024,
    "name": "Galaxy A16 5G"
  },
  {
    "id": "galaxy-a35-5g",
    "dimensions": {
      "heightMm": 161.7,
      "thicknessMm": 8.2,
      "widthMm": 78,
      "weightGrams": 209
    },
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP OIS triple camera, 120Hz Super AMOLED"
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 25,
        "capacity": "5000 mAh"
      },
      "build": {
        "ip": "IP67",
        "frameMaterial": "Metal"
      },
      "performance": {
        "ramGb": 8,
        "benchmarkScore": null,
        "chipset": "Exynos 1380",
        "storageGb": 128
      },
      "display": {
        "peakNits": 1000,
        "sizeInches": 6.6,
        "resolution": "1080x2340",
        "refreshHz": 120,
        "type": "Super AMOLED"
      }
    },
    "priceInr": 27999,
    "releaseYear": 2024,
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "frameColor": "#3e424b",
      "lenses": 3,
      "backColor": "#3e424b"
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a35-5g-awesome-navy-128gb-sm-a356ezkjins/",
    "name": "Galaxy A35 5G",
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "brand": "Samsung"
  },
  {
    "id": "galaxy-a55-5g",
    "releaseYear": 2024,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a55-5g-awesome-navy-128gb-sm-a556ezkzins/",
    "brand": "Samsung",
    "category": "phone",
    "dimensions": {
      "heightMm": 161.1,
      "widthMm": 77.4,
      "thicknessMm": 8.2,
      "weightGrams": 213
    },
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "visuals": {
      "lenses": 3,
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "frameColor": "#3e424b",
      "backColor": "#3e424b"
    },
    "specs": {
      "battery": {
        "capacity": "5000 mAh",
        "wiredWatts": 25,
        "wirelessWatts": null
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "IP67"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP OIS triple camera, 32MP front, Knox Vault"
      },
      "performance": {
        "benchmarkScore": null,
        "ramGb": 8,
        "storageGb": 128,
        "chipset": "Exynos 1480"
      },
      "display": {
        "type": "Super AMOLED",
        "sizeInches": 6.6,
        "resolution": "1080x2340",
        "refreshHz": 120,
        "peakNits": 1000
      }
    },
    "name": "Galaxy A55 5G",
    "priceInr": 36999
  },
  {
    "id": "galaxy-f05",
    "name": "Galaxy F05",
    "dimensions": {
      "thicknessMm": 8.8,
      "heightMm": 168.8,
      "weightGrams": 195,
      "widthMm": 78.2
    },
    "priceInr": 7999,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f05-blue-64gb-sm-e055fdbdins/",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3",
        "primaryFeature": "50MP + 2MP dual camera, leather pattern finish"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 64,
        "ramGb": 4,
        "chipset": "MediaTek Helio G85"
      },
      "display": {
        "type": "PLS LCD",
        "resolution": "720x1600",
        "refreshHz": null,
        "sizeInches": 6.7,
        "peakNits": null
      },
      "battery": {
        "wirelessWatts": null,
        "wiredWatts": 25,
        "capacity": "5000 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "brand": "Samsung",
    "visuals": {
      "frameColor": "#3a5081",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 2,
      "backColor": "#3a5081"
    },
    "category": "phone",
    "releaseYear": 2024
  },
  {
    "id": "galaxy-f15-5g",
    "specs": {
      "battery": {
        "wiredWatts": null,
        "capacity": "6000 mAh",
        "wirelessWatts": null
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "display": {
        "resolution": "1080x2340",
        "sizeInches": 6.5,
        "refreshHz": 90,
        "type": "Super AMOLED",
        "peakNits": null
      },
      "performance": {
        "ramGb": 4,
        "benchmarkScore": null,
        "chipset": "MediaTek Dimensity 6100+",
        "storageGb": 128
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery"
      }
    },
    "priceInr": 11999,
    "releaseYear": 2024,
    "visuals": {
      "lenses": 3,
      "frameColor": "#211e16",
      "backColor": "#211e16",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ]
    },
    "dimensions": {
      "widthMm": 76.8,
      "thicknessMm": 9.3,
      "heightMm": 160.1,
      "weightGrams": 217
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f15-5g-black-128gb-sm-e156bzkdins/",
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "brand": "Samsung",
    "name": "Galaxy F15 5G"
  },
  {
    "id": "galaxy-f55-5g",
    "name": "Galaxy F55 5G",
    "brand": "Samsung",
    "releaseYear": 2024,
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "priceInr": 26999,
    "dimensions": {
      "weightGrams": 180,
      "widthMm": 76.5,
      "thicknessMm": 7.8,
      "heightMm": 163.9
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f55-raisin-black-128gb-sm-e556bzkains/",
    "visuals": {
      "lenses": 3,
      "frameColor": "#000000",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "backColor": "#000000"
    },
    "category": "phone",
    "specs": {
      "performance": {
        "benchmarkScore": null,
        "ramGb": 8,
        "storageGb": 128,
        "chipset": "Snapdragon 7 Gen 1"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "5000 mAh",
        "wiredWatts": 45
      },
      "display": {
        "type": "Super AMOLED Plus",
        "refreshHz": 120,
        "peakNits": null,
        "sizeInches": 6.7,
        "resolution": "1080x2400"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.2, Fingerprint",
        "primaryFeature": "50MP OIS triple camera, 50MP front, Vegan Leather design"
      }
    }
  },
  {
    "id": "galaxy-m05",
    "priceInr": null,
    "brand": "Samsung",
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "specs": {
      "battery": {
        "wiredWatts": 25,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "performance": {
        "storageGb": 64,
        "ramGb": 4,
        "benchmarkScore": null,
        "chipset": "MediaTek Helio G85"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 2MP dual camera, 5000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3"
      },
      "display": {
        "peakNits": null,
        "refreshHz": null,
        "type": "PLS LCD",
        "sizeInches": 6.7,
        "resolution": "720x1600"
      }
    },
    "releaseYear": 2024,
    "name": "Galaxy M05",
    "visuals": {
      "backColor": "#a5dfd3",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "lenses": 2,
      "frameColor": "#a5dfd3"
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m05-light-blue-64gb-sm-m055flgdins/",
    "dimensions": {
      "heightMm": 168.8,
      "widthMm": 78.2,
      "weightGrams": 195,
      "thicknessMm": 8.8
    },
    "category": "phone"
  },
  {
    "id": "galaxy-m15-5g",
    "visuals": {
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 3,
      "frameColor": "#3a414a",
      "backColor": "#3a414a"
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m15-5g-dark-blue-128gb-sm-m156bdbhinu/",
    "name": "Galaxy M15 5G",
    "category": "phone",
    "specs": {
      "performance": {
        "ramGb": 8,
        "chipset": "MediaTek Dimensity 6100+",
        "storageGb": 128,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint"
      },
      "battery": {
        "capacity": "6000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "display": {
        "type": "Super AMOLED",
        "resolution": "1080x2340",
        "sizeInches": 6.5,
        "peakNits": 800,
        "refreshHz": 90
      }
    },
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "releaseYear": 2024,
    "priceInr": null,
    "brand": "Samsung",
    "dimensions": {
      "widthMm": 76.8,
      "weightGrams": 217,
      "heightMm": 160.1,
      "thicknessMm": 9.3
    }
  },
  {
    "id": "galaxy-m35-5g",
    "specs": {
      "display": {
        "type": "Super AMOLED",
        "refreshHz": 120,
        "resolution": "1080x2340",
        "sizeInches": 6.6,
        "peakNits": 1000
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 8MP + 2MP triple camera, 6000mAh battery, Vapor Chamber"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "performance": {
        "ramGb": 6,
        "chipset": "Exynos 1380",
        "storageGb": 128,
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "6000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 25
      }
    },
    "priceInr": null,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m35-5g-light-blue-128gb-sm-m356blbbins/",
    "releaseYear": 2024,
    "dimensions": {
      "widthMm": 78.6,
      "thicknessMm": 9.1,
      "heightMm": 162.3,
      "weightGrams": 222
    },
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "visuals": {
      "frameColor": "#9db9c3",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#9db9c3",
      "lenses": 3
    },
    "name": "Galaxy M35 5G",
    "brand": "Samsung",
    "category": "phone"
  },
  {
    "id": "galaxy-m55-5g",
    "specs": {
      "performance": {
        "benchmarkScore": null,
        "ramGb": 8,
        "chipset": "Snapdragon 7 Gen 1",
        "storageGb": 128
      },
      "display": {
        "type": "Super AMOLED Plus",
        "peakNits": 1000,
        "refreshHz": 120,
        "sizeInches": 6.7,
        "resolution": "1080x2400"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.2, Fingerprint",
        "primaryFeature": "50MP OIS triple camera, 50MP front, 45W charging"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "5000 mAh",
        "wiredWatts": 45
      }
    },
    "updatedAt": "2026-12-12T16:04:26.661Z",
    "visuals": {
      "frameColor": "#14192f",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#14192f",
      "lenses": 3
    },
    "category": "phone",
    "releaseYear": 2024,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m55-5g-black-128gb-sm-m556bzkains/",
    "name": "Galaxy M55 5G",
    "priceInr": 26999,
    "brand": "Samsung",
    "dimensions": {
      "thicknessMm": 7.8,
      "widthMm": 76.5,
      "weightGrams": 180,
      "heightMm": 163.9
    }
  },
  {
    "id": "galaxy-m55s-5g",
    "visuals": {
      "lenses": 3,
      "frameColor": "#303233",
      "backColor": "#303233",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ]
    },
    "priceInr": null,
    "dimensions": {
      "heightMm": 163.9,
      "widthMm": 76.5,
      "thicknessMm": 7.8,
      "weightGrams": 180
    },
    "brand": "Samsung",
    "releaseYear": 2024,
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 6, Bluetooth v5.2, Fingerprint",
        "primaryFeature": "50MP OIS triple camera, 50MP front, 45W charging"
      },
      "performance": {
        "storageGb": 128,
        "ramGb": 8,
        "chipset": "Snapdragon 7 Gen 1",
        "benchmarkScore": null
      },
      "display": {
        "type": "Super AMOLED Plus",
        "resolution": "1080x2400",
        "refreshHz": 120,
        "sizeInches": 6.7,
        "peakNits": 1000
      },
      "battery": {
        "wiredWatts": 45,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-m/galaxy-m55s-black-128gb-sm-m558bzkains/",
    "name": "Galaxy M55s 5G",
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.661Z"
  },
  {
    "id": "galaxy-s24",
    "category": "phone",
    "brand": "Samsung",
    "priceInr": 79999,
    "dimensions": {
      "widthMm": 70.6,
      "heightMm": 147,
      "thicknessMm": 7.6,
      "weightGrams": 167
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s24/buy/",
    "specs": {
      "battery": {
        "capacity": "4000 mAh",
        "wirelessWatts": null,
        "wiredWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint"
      },
      "performance": {
        "ramGb": 8,
        "benchmarkScore": null,
        "chipset": null,
        "storageGb": 256
      },
      "display": {
        "peakNits": 2600,
        "resolution": "2340x1080",
        "type": "Dynamic AMOLED 2X",
        "sizeInches": 6.2,
        "refreshHz": 120
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Armor Aluminum"
      }
    },
    "visuals": {
      "frameColor": "#4e476e",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "backColor": "#4e476e",
      "lenses": 3
    },
    "releaseYear": 2024,
    "name": "Galaxy S24",
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s24-fe",
    "specs": {
      "display": {
        "type": "Dynamic AMOLED 2X",
        "resolution": "1080x2340",
        "peakNits": null,
        "refreshHz": 120,
        "sizeInches": 6.7
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "Exynos 2400e",
        "ramGb": 8,
        "storageGb": 128
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": null
      },
      "battery": {
        "wiredWatts": null,
        "capacity": "4700 mAh",
        "wirelessWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 8MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint"
      }
    },
    "updatedAt": "2026-12-12T16:04:26.659Z",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s24-fe/buy/",
    "priceInr": 59999,
    "releaseYear": 2024,
    "dimensions": {
      "thicknessMm": 8,
      "weightGrams": 213,
      "heightMm": 162,
      "widthMm": 77.3
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#759bc4",
      "lenses": 3,
      "frameColor": "#759bc4"
    },
    "name": "Galaxy S24 FE",
    "category": "phone",
    "brand": "Samsung"
  },
  {
    "id": "galaxy-s24-ultra",
    "brand": "Samsung",
    "updatedAt": "2026-12-12T16:04:26.659Z",
    "releaseYear": 2024,
    "visuals": {
      "lenses": 3,
      "frameColor": "#8b8882",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#8b8882"
    },
    "priceInr": 129999,
    "name": "Galaxy S24 Ultra",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s24-ultra/buy/",
    "category": "phone",
    "dimensions": {
      "weightGrams": 232,
      "thicknessMm": 8.6,
      "heightMm": 162.3,
      "widthMm": 79
    },
    "specs": {
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": "5000 mAh"
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Titanium"
      },
      "display": {
        "resolution": "3120x1440",
        "sizeInches": 6.8,
        "refreshHz": 120,
        "type": "Dynamic AMOLED 2X",
        "peakNits": 2600
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP quad camera + 5x optical zoom, S Pen, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 7, UWB, NFC, Fingerprint"
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": "Snapdragon 8 Gen 3 for Galaxy",
        "ramGb": 12,
        "storageGb": 256
      }
    }
  },
  {
    "id": "galaxy-s24-plus",
    "visuals": {
      "backColor": "#f1d77b",
      "screenWallpaperGradient": [
        "#f6d365",
        "#fda085"
      ],
      "lenses": 3,
      "frameColor": "#f1d77b"
    },
    "name": "Galaxy S24+",
    "releaseYear": 2024,
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, UWB, NFC, Fingerprint",
        "primaryFeature": "50MP + 10MP + 12MP triple camera, Galaxy AI"
      },
      "performance": {
        "benchmarkScore": null,
        "ramGb": 12,
        "storageGb": 256,
        "chipset": null
      },
      "display": {
        "refreshHz": 120,
        "peakNits": 2600,
        "type": "Dynamic AMOLED 2X",
        "resolution": "3120x1440",
        "sizeInches": 6.7
      },
      "battery": {
        "wiredWatts": null,
        "capacity": "4900 mAh",
        "wirelessWatts": null
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Armor Aluminum"
      }
    },
    "dimensions": {
      "heightMm": 158.5,
      "weightGrams": 196,
      "widthMm": 75.9,
      "thicknessMm": 7.7
    },
    "priceInr": 99999,
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.659Z",
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s24/buy/"
  },
  {
    "id": "galaxy-z-flip6",
    "releaseYear": 2024,
    "brand": "Samsung",
    "dimensions": {
      "heightMm": 165.1,
      "widthMm": 71.9,
      "thicknessMm": 6.9,
      "weightGrams": 187
    },
    "category": "phone",
    "name": "Galaxy Z Flip6",
    "priceInr": 109999,
    "specs": {
      "battery": {
        "capacity": "4000 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "performance": {
        "chipset": "Snapdragon 8 Gen 3 for Galaxy",
        "benchmarkScore": null,
        "storageGb": 256,
        "ramGb": 12
      },
      "build": {
        "ip": "IP48",
        "frameMaterial": "Armor Aluminum"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, Bluetooth v5.3, NFC, Fingerprint",
        "primaryFeature": "6.7-inch foldable AMOLED + FlexWindow, 50MP dual camera"
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "sizeInches": 6.7,
        "peakNits": null,
        "resolution": "2640x1080",
        "refreshHz": 120
      }
    },
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-flip6/buy/",
    "visuals": {
      "lenses": 2,
      "backColor": "#6c92b8",
      "frameColor": "#6c92b8",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ]
    }
  },
  {
    "id": "galaxy-z-fold6",
    "name": "Galaxy Z Fold6",
    "releaseYear": 2024,
    "category": "phone",
    "specs": {
      "performance": {
        "ramGb": 12,
        "chipset": "Snapdragon 8 Gen 3 for Galaxy",
        "storageGb": 256,
        "benchmarkScore": null
      },
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP48"
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "peakNits": 2600,
        "refreshHz": 120,
        "resolution": "2160x1856",
        "sizeInches": 7.6
      },
      "connectivityAndExtras": {
        "primaryFeature": "7.6-inch foldable AMOLED, 50MP triple camera, Galaxy AI",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, Bluetooth v5.3, NFC, Fingerprint"
      },
      "battery": {
        "capacity": "4400 mAh",
        "wirelessWatts": null,
        "wiredWatts": null
      }
    },
    "dimensions": {
      "widthMm": 132.6,
      "weightGrams": 239,
      "heightMm": 153.5,
      "thicknessMm": 5.6
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-z-fold6/buy/",
    "brand": "Samsung",
    "visuals": {
      "backColor": "#2f3b52",
      "frameColor": "#2f3b52",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "priceInr": 164999,
    "updatedAt": "2026-12-12T16:04:26.660Z"
  },
  {
    "id": "galaxy-a15-5g",
    "updatedAt": "2026-12-12T16:04:26.660Z",
    "visuals": {
      "frameColor": "#3f4251",
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "lenses": 3,
      "backColor": "#3f4251"
    },
    "brand": "Samsung",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a15-5g-blue-black-128gb-sm-a156ezknins/",
    "category": "phone",
    "dimensions": {
      "widthMm": 76.8,
      "heightMm": 160.1,
      "weightGrams": 200,
      "thicknessMm": 8.4
    },
    "priceInr": null,
    "specs": {
      "battery": {
        "wirelessWatts": null,
        "capacity": "5000 mAh",
        "wiredWatts": 25
      },
      "performance": {
        "ramGb": 6,
        "benchmarkScore": null,
        "storageGb": 128,
        "chipset": "MediaTek Dimensity 6100+"
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "display": {
        "type": "Super AMOLED",
        "refreshHz": 90,
        "peakNits": 800,
        "sizeInches": 6.5,
        "resolution": "1080x2340"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.3, Fingerprint",
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 90Hz Super AMOLED"
      }
    },
    "name": "Galaxy A15 5G",
    "releaseYear": 2023
  },
  {
    "id": "galaxy-s23",
    "name": "Galaxy S23",
    "dimensions": {
      "widthMm": 70.9,
      "heightMm": 146.3,
      "thicknessMm": 7.6,
      "weightGrams": 168
    },
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint",
        "primaryFeature": "50MP + 10MP + 12MP triple camera, 3x optical zoom"
      },
      "performance": {
        "storageGb": 128,
        "ramGb": 8,
        "benchmarkScore": null,
        "chipset": "Snapdragon 8 Gen 2 for Galaxy"
      },
      "battery": {
        "capacity": "3900 mAh",
        "wiredWatts": null,
        "wirelessWatts": null
      },
      "display": {
        "refreshHz": 120,
        "sizeInches": 6.1,
        "resolution": "2340x1080",
        "peakNits": null,
        "type": "Dynamic AMOLED 2X"
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Armor Aluminum"
      }
    },
    "visuals": {
      "backColor": "#2a2b2e",
      "frameColor": "#2a2b2e",
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "lenses": 3
    },
    "category": "phone",
    "brand": "Samsung",
    "priceInr": 74999,
    "updatedAt": "2026-12-12T16:04:26.659Z",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s23/buy/",
    "releaseYear": 2023
  },
  {
    "id": "galaxy-s23-fe",
    "dimensions": {
      "weightGrams": 209,
      "thicknessMm": 8.2,
      "heightMm": 158,
      "widthMm": 76.5
    },
    "brand": "Samsung",
    "category": "phone",
    "priceInr": 49999,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s23-fe/buy/",
    "specs": {
      "build": {
        "ip": "IP68",
        "frameMaterial": null
      },
      "display": {
        "peakNits": null,
        "type": "Dynamic AMOLED 2X",
        "resolution": "1080x2340",
        "sizeInches": 6.4,
        "refreshHz": 120
      },
      "performance": {
        "storageGb": 128,
        "chipset": null,
        "benchmarkScore": null,
        "ramGb": 8
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "4500 mAh",
        "wiredWatts": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 12MP + 8MP triple camera, 3x optical zoom",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, NFC, Fingerprint"
      }
    },
    "visuals": {
      "lenses": 3,
      "frameColor": "#a8d5c2",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "backColor": "#a8d5c2"
    },
    "name": "Galaxy S23 FE",
    "releaseYear": 2023,
    "updatedAt": "2026-12-12T16:04:26.659Z"
  },
  {
    "id": "galaxy-s23-ultra",
    "brand": "Samsung",
    "updatedAt": "2026-12-12T16:04:26.659Z",
    "category": "phone",
    "dimensions": {
      "widthMm": 78.1,
      "weightGrams": 233,
      "heightMm": 163.4,
      "thicknessMm": 8.9
    },
    "name": "Galaxy S23 Ultra",
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s23-ultra/buy/",
    "releaseYear": 2023,
    "visuals": {
      "frameColor": "#5c665d",
      "lenses": 3,
      "backColor": "#5c665d",
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ]
    },
    "priceInr": 124999,
    "specs": {
      "build": {
        "frameMaterial": "Armor Aluminum",
        "ip": "IP68"
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "refreshHz": 120,
        "peakNits": null,
        "sizeInches": 6.8,
        "resolution": "3088x1440"
      },
      "connectivityAndExtras": {
        "primaryFeature": "200MP quad camera + 10x optical zoom, S Pen",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, UWB, NFC, Fingerprint"
      },
      "battery": {
        "capacity": "5000 mAh",
        "wirelessWatts": null,
        "wiredWatts": 45
      },
      "performance": {
        "ramGb": 12,
        "storageGb": 256,
        "benchmarkScore": null,
        "chipset": "Snapdragon 8 Gen 2 for Galaxy"
      }
    }
  },
  {
    "id": "galaxy-s23-plus",
    "brand": "Samsung",
    "name": "Galaxy S23+",
    "priceInr": 94999,
    "visuals": {
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ],
      "backColor": "#e7e4dc",
      "frameColor": "#e7e4dc",
      "lenses": 3
    },
    "releaseYear": 2023,
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s23/buy/",
    "dimensions": {
      "heightMm": 157.8,
      "thicknessMm": 7.6,
      "weightGrams": 195,
      "widthMm": 76.2
    },
    "category": "phone",
    "updatedAt": "2026-12-12T16:04:26.659Z",
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 10MP + 12MP triple camera, 3x optical zoom",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6E, UWB, NFC, Fingerprint"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 256,
        "chipset": "Snapdragon 8 Gen 2 for Galaxy",
        "ramGb": 8
      },
      "build": {
        "ip": "IP68",
        "frameMaterial": "Armor Aluminum"
      },
      "display": {
        "peakNits": null,
        "refreshHz": 120,
        "resolution": "2340x1080",
        "sizeInches": 6.6,
        "type": "Dynamic AMOLED 2X"
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": "4700 mAh",
        "wiredWatts": 45
      }
    }
  },
  {
    "id": "galaxy-f13",
    "specs": {
      "performance": {
        "storageGb": 64,
        "benchmarkScore": null,
        "ramGb": 4,
        "chipset": "Exynos 850"
      },
      "battery": {
        "wiredWatts": 15,
        "capacity": "6000 mAh",
        "wirelessWatts": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "display": {
        "sizeInches": 6.6,
        "resolution": "1080x2408",
        "refreshHz": null,
        "peakNits": null,
        "type": "PLS LCD"
      },
      "connectivityAndExtras": {
        "primaryFeature": "50MP + 5MP + 2MP triple camera, 6000mAh battery",
        "portsOrSensors": "USB-C (USB 2.0), Wi-Fi 5, Bluetooth v5.0, Fingerprint"
      }
    },
    "releaseYear": 2022,
    "priceInr": 11999,
    "updatedAt": "2026-12-12T16:04:26.662Z",
    "category": "phone",
    "dimensions": {
      "thicknessMm": 9.3,
      "heightMm": 165.4,
      "weightGrams": 207,
      "widthMm": 76.9
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-f/galaxy-f13-4gb-ram-awesomeblue-64gb-sm-e135flbdins/",
    "brand": "Samsung",
    "name": "Galaxy F13",
    "visuals": {
      "lenses": 3,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#7ab7dc",
      "frameColor": "#7ab7dc"
    }
  },
  {
    "id": "galaxy-s21-fe-5g",
    "updatedAt": "2026-12-12T16:04:26.659Z",
    "visuals": {
      "frameColor": "#8b9384",
      "backColor": "#8b9384",
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "lenses": 3
    },
    "category": "phone",
    "name": "Galaxy S21 FE 5G",
    "specs": {
      "battery": {
        "wirelessWatts": 15,
        "capacity": "4500 mAh",
        "wiredWatts": 25
      },
      "build": {
        "frameMaterial": null,
        "ip": "IP68"
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP + 12MP + 8MP triple camera, 3x optical zoom, 32MP front",
        "portsOrSensors": "USB-C (USB 3.2 Gen 1), Wi-Fi 6, NFC, Fingerprint"
      },
      "performance": {
        "chipset": "Exynos 2100",
        "ramGb": 8,
        "storageGb": 256,
        "benchmarkScore": null
      },
      "display": {
        "type": "Dynamic AMOLED 2X",
        "resolution": "2340x1080",
        "sizeInches": 6.4,
        "refreshHz": 120,
        "peakNits": null
      }
    },
    "sourceUrl": "https://www.samsung.com/in/smartphones/galaxy-s21-5g/specs/",
    "brand": "Samsung",
    "priceInr": 49999,
    "releaseYear": 2022,
    "dimensions": {
      "weightGrams": 177,
      "thicknessMm": 7.9,
      "widthMm": 74.5,
      "heightMm": 155.7
    }
  },
  {
    "id": "redmi-17c-5g",
    "priceInr": 21999,
    "name": "Redmi 17C 5G",
    "sourceUrl": "https://www.mi.com/in/phone",
    "brand": "Xiaomi",
    "category": "phone",
    "updatedAt": "2026-12-21T04:30:11.425Z",
    "releaseYear": 2026,
    "dimensions": {
      "widthMm": null,
      "weightGrams": null,
      "heightMm": null,
      "thicknessMm": null
    },
    "visuals": {
      "backColor": "#2b2b2b",
      "screenWallpaperGradient": [
        "#ff9966",
        "#ff5e62"
      ],
      "lenses": 2,
      "frameColor": "#1c1c1c"
    },
    "specs": {
      "battery": {
        "wiredWatts": null,
        "wirelessWatts": null,
        "capacity": null
      },
      "performance": {
        "chipset": null,
        "ramGb": null,
        "storageGb": null,
        "benchmarkScore": null
      },
      "display": {
        "type": null,
        "peakNits": null,
        "refreshHz": null,
        "resolution": null,
        "sizeInches": null
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "5G",
        "portsOrSensors": null
      }
    }
  },
  {
    "id": "redmi-note-17-pro-max-5g",
    "specs": {
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "display": {
        "type": null,
        "peakNits": null,
        "refreshHz": null,
        "resolution": null,
        "sizeInches": null
      },
      "connectivityAndExtras": {
        "primaryFeature": "mAhster of Strength",
        "portsOrSensors": null
      },
      "battery": {
        "capacity": null,
        "wirelessWatts": null,
        "wiredWatts": null
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": null,
        "ramGb": null,
        "chipset": null
      }
    },
    "visuals": {
      "backColor": "#34495e",
      "lenses": 3,
      "screenWallpaperGradient": [
        "#3494e6",
        "#ec6ead"
      ],
      "frameColor": "#2c3e50"
    },
    "releaseYear": 2026,
    "dimensions": {
      "weightGrams": null,
      "widthMm": null,
      "heightMm": null,
      "thicknessMm": null
    },
    "priceInr": 52999,
    "brand": "Xiaomi",
    "category": "phone",
    "name": "Redmi Note 17 Pro Max 5G",
    "sourceUrl": "https://www.mi.com/in/phone",
    "updatedAt": "2026-12-21T04:30:12.248Z"
  },
  {
    "id": "ipad-air-11-m4",
    "category": "tablet",
    "releaseYear": 2026,
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "name": "iPad Air 11-inch (M4)",
    "specs": {
      "battery": {
        "wiredWatts": 20,
        "wirelessWatts": 0,
        "capacity": "28.93 Wh"
      },
      "build": {
        "ip": "None",
        "frameMaterial": "Aluminum"
      },
      "connectivityAndExtras": {
        "primaryFeature": "12MP rear, 12MP landscape front",
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, Touch ID"
      },
      "performance": {
        "ramGb": 12,
        "chipset": "Apple M4",
        "storageGb": 128,
        "benchmarkScore": null
      },
      "display": {
        "peakNits": 500,
        "resolution": "2360x1640",
        "sizeInches": 11,
        "type": "Liquid Retina LCD",
        "refreshHz": 60
      }
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#43e97b",
        "#38f9d7"
      ],
      "frameColor": "#6f8aa5",
      "lenses": 1,
      "backColor": "#6f8aa5"
    },
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "brand": "Apple",
    "dimensions": {
      "heightMm": 247.6,
      "weightGrams": 464,
      "widthMm": 178.5,
      "thicknessMm": 6.1
    },
    "priceInr": 64900
  },
  {
    "id": "ipad-air-13-m4",
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "USB-C (USB 3), Wi-Fi 7, Touch ID",
        "primaryFeature": "12MP rear, 12MP landscape front"
      },
      "display": {
        "peakNits": 500,
        "type": "Liquid Retina LCD",
        "refreshHz": 60,
        "sizeInches": 13,
        "resolution": "2732x2048"
      },
      "performance": {
        "benchmarkScore": null,
        "storageGb": 128,
        "ramGb": 12,
        "chipset": "Apple M4"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      },
      "battery": {
        "wiredWatts": 20,
        "wirelessWatts": 0,
        "capacity": "36.59 Wh"
      }
    },
    "releaseYear": 2026,
    "category": "tablet",
    "dimensions": {
      "heightMm": 280.6,
      "weightGrams": 617,
      "thicknessMm": 6.1,
      "widthMm": 214.9
    },
    "priceInr": 84900,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "brand": "Apple",
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "name": "iPad Air 13-inch (M4)",
    "visuals": {
      "backColor": "#8e939c",
      "lenses": 1,
      "frameColor": "#8e939c",
      "screenWallpaperGradient": [
        "#a18cd1",
        "#fbc2eb"
      ]
    }
  },
  {
    "id": "ipad-pro-11-m5",
    "dimensions": {
      "thicknessMm": 5.3,
      "widthMm": 177.5,
      "heightMm": 249.7,
      "weightGrams": 444
    },
    "category": "tablet",
    "visuals": {
      "lenses": 1,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#a7adb8",
      "frameColor": "#a7adb8"
    },
    "releaseYear": 2025,
    "brand": "Apple",
    "specs": {
      "display": {
        "type": "Ultra Retina XDR tandem OLED (ProMotion)",
        "resolution": "2420x1668",
        "sizeInches": 11,
        "peakNits": 1600,
        "refreshHz": 120
      },
      "build": {
        "ip": "None",
        "frameMaterial": "Aluminum"
      },
      "performance": {
        "ramGb": 12,
        "chipset": "Apple M5",
        "benchmarkScore": null,
        "storageGb": 256
      },
      "battery": {
        "wirelessWatts": 0,
        "wiredWatts": null,
        "capacity": "31.29 Wh"
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Thunderbolt / USB4, Wi-Fi 7, Face ID",
        "primaryFeature": "12MP rear, 12MP landscape Center Stage front"
      }
    },
    "priceInr": 99900,
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "name": "iPad Pro 11-inch (M5)",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "ipad-pro-13-m5",
    "dimensions": {
      "widthMm": 215.5,
      "weightGrams": 579,
      "thicknessMm": 5.1,
      "heightMm": 281.6
    },
    "visuals": {
      "screenWallpaperGradient": [
        "#667eea",
        "#764ba2"
      ],
      "frameColor": "#2a2b2e",
      "backColor": "#2a2b2e",
      "lenses": 1
    },
    "brand": "Apple",
    "priceInr": 129900,
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": "Thunderbolt / USB4, Wi-Fi 7, Face ID",
        "primaryFeature": "12MP rear, 12MP landscape Center Stage front"
      },
      "battery": {
        "wirelessWatts": 0,
        "capacity": "38.99 Wh",
        "wiredWatts": null
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      },
      "display": {
        "sizeInches": 13,
        "resolution": "2752x2064",
        "refreshHz": 120,
        "peakNits": 1600,
        "type": "Ultra Retina XDR tandem OLED (ProMotion)"
      },
      "performance": {
        "chipset": "Apple M5",
        "storageGb": 256,
        "benchmarkScore": null,
        "ramGb": 12
      }
    },
    "category": "tablet",
    "name": "iPad Pro 13-inch (M5)",
    "releaseYear": 2025,
    "sourceUrl": "https://www.apple.com/in/ipad/compare/",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "redmi-pad-2",
    "priceInr": 20999,
    "brand": "Xiaomi",
    "sourceUrl": "https://www.mi.com/in/tablet",
    "dimensions": {
      "heightMm": null,
      "weightGrams": null,
      "widthMm": null,
      "thicknessMm": null
    },
    "category": "tablet",
    "updatedAt": "2026-12-21T04:30:12.847Z",
    "releaseYear": 2026,
    "visuals": {
      "backColor": "#cccccc",
      "lenses": 1,
      "frameColor": "#555555",
      "screenWallpaperGradient": [
        "#ff758c",
        "#ff7eb3"
      ]
    },
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": null,
        "primaryFeature": "9000mAh Battery"
      },
      "battery": {
        "capacity": "9000",
        "wirelessWatts": null,
        "wiredWatts": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "performance": {
        "benchmarkScore": null,
        "chipset": null,
        "ramGb": null,
        "storageGb": null
      },
      "display": {
        "refreshHz": null,
        "type": null,
        "resolution": null,
        "sizeInches": null,
        "peakNits": null
      }
    },
    "name": "Redmi Pad 2"
  },
  {
    "id": "redmi-pad-2-pro",
    "name": "Redmi Pad 2 Pro",
    "category": "tablet",
    "brand": "Xiaomi",
    "priceInr": 30999,
    "sourceUrl": "https://www.mi.com/in/tablet",
    "updatedAt": "2026-12-21T04:30:13.415Z",
    "visuals": {
      "screenWallpaperGradient": [
        "#f7ff00",
        "#db36a4"
      ],
      "backColor": "#f5f5f5",
      "frameColor": "#4a4a4a",
      "lenses": 1
    },
    "releaseYear": 2026,
    "specs": {
      "connectivityAndExtras": {
        "portsOrSensors": null,
        "primaryFeature": "2.5K Crystal-Clear Display 30.73cm"
      },
      "display": {
        "refreshHz": null,
        "type": "2.5K Crystal-Clear Display",
        "resolution": null,
        "sizeInches": 12.1,
        "peakNits": null
      },
      "battery": {
        "wirelessWatts": null,
        "capacity": null,
        "wiredWatts": null
      },
      "build": {
        "ip": null,
        "frameMaterial": null
      },
      "performance": {
        "storageGb": null,
        "ramGb": null,
        "benchmarkScore": null,
        "chipset": null
      }
    },
    "dimensions": {
      "thicknessMm": null,
      "heightMm": null,
      "widthMm": null,
      "weightGrams": null
    }
  },
  {
    "id": "xiaomi-pad-8",
    "name": "Xiaomi Pad 8",
    "category": "tablet",
    "priceInr": 39999,
    "specs": {
      "display": {
        "refreshHz": null,
        "peakNits": null,
        "resolution": null,
        "sizeInches": null,
        "type": null
      },
      "build": {
        "frameMaterial": null,
        "ip": null
      },
      "battery": {
        "wiredWatts": null,
        "capacity": null,
        "wirelessWatts": null
      },
      "performance": {
        "chipset": null,
        "storageGb": null,
        "ramGb": null,
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": null,
        "primaryFeature": "Future of Computing"
      }
    },
    "releaseYear": 2026,
    "visuals": {
      "screenWallpaperGradient": [
        "#00c6ff",
        "#0072ff"
      ],
      "backColor": "#e0e0e0",
      "frameColor": "#333333",
      "lenses": 1
    },
    "dimensions": {
      "thicknessMm": null,
      "widthMm": null,
      "heightMm": null,
      "weightGrams": null
    },
    "updatedAt": "2026-12-21T04:30:13.988Z",
    "brand": "Xiaomi",
    "sourceUrl": "https://www.mi.com/in/tablet"
  },
  {
    "id": "macbook-air-13-m5",
    "priceInr": 119900,
    "brand": "Apple",
    "dimensions": {
      "heightMm": 215,
      "widthMm": 304.1,
      "thicknessMm": 11.3,
      "weightGrams": 1230
    },
    "visuals": {
      "lenses": 0,
      "frameColor": "#9ca3af",
      "screenWallpaperGradient": [
        "#84fab0",
        "#8fd3f4"
      ],
      "backColor": "#9ca3af"
    },
    "sourceUrl": "https://www.apple.com/in/mac/",
    "specs": {
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      },
      "battery": {
        "capacity": "53.8 Wh",
        "wiredWatts": 70,
        "wirelessWatts": 0
      },
      "connectivityAndExtras": {
        "portsOrSensors": "2x Thunderbolt 4, MagSafe 3, headphone jack",
        "primaryFeature": "12MP Center Stage webcam with Desk View"
      },
      "performance": {
        "storageGb": 512,
        "chipset": "Apple M5",
        "ramGb": 16,
        "benchmarkScore": null
      },
      "display": {
        "type": "Liquid Retina",
        "peakNits": 500,
        "refreshHz": 60,
        "resolution": "2560x1664",
        "sizeInches": 13.6
      }
    },
    "category": "laptop",
    "releaseYear": 2026,
    "name": "MacBook Air 13-inch (M5)",
    "updatedAt": "2026-12-09T15:43:33.184Z"
  },
  {
    "id": "macbook-air-15-m5",
    "priceInr": 144900,
    "dimensions": {
      "heightMm": 237.6,
      "widthMm": 340.4,
      "thicknessMm": 11.5,
      "weightGrams": 1510
    },
    "sourceUrl": "https://www.apple.com/in/mac/",
    "releaseYear": 2026,
    "brand": "Apple",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "visuals": {
      "frameColor": "#b8c3d1",
      "lenses": 0,
      "screenWallpaperGradient": [
        "#4facfe",
        "#00f2fe"
      ],
      "backColor": "#b8c3d1"
    },
    "specs": {
      "performance": {
        "storageGb": 512,
        "ramGb": 16,
        "chipset": "Apple M5",
        "benchmarkScore": null
      },
      "connectivityAndExtras": {
        "portsOrSensors": "2x Thunderbolt 4, MagSafe 3, headphone jack",
        "primaryFeature": "12MP Center Stage webcam with Desk View"
      },
      "battery": {
        "wiredWatts": 70,
        "wirelessWatts": 0,
        "capacity": "66.5 Wh"
      },
      "display": {
        "resolution": "2880x1864",
        "sizeInches": 15.3,
        "type": "Liquid Retina",
        "peakNits": 500,
        "refreshHz": 60
      },
      "build": {
        "ip": "None",
        "frameMaterial": "Aluminum"
      }
    },
    "name": "MacBook Air 15-inch (M5)",
    "category": "laptop"
  },
  {
    "id": "macbook-pro-14-m6",
    "priceInr": 239900,
    "specs": {
      "connectivityAndExtras": {
        "primaryFeature": "12MP Center Stage webcam, studio-quality mics",
        "portsOrSensors": "3x Thunderbolt, HDMI, SDXC, MagSafe 3"
      },
      "display": {
        "peakNits": 1600,
        "type": "Liquid Retina XDR (ProMotion)",
        "refreshHz": 120,
        "sizeInches": 14.2,
        "resolution": "3024x1964"
      },
      "build": {
        "frameMaterial": "Aluminum",
        "ip": "None"
      },
      "performance": {
        "ramGb": 16,
        "storageGb": 1024,
        "chipset": "Apple M6",
        "benchmarkScore": null
      },
      "battery": {
        "capacity": "72.6 Wh",
        "wirelessWatts": 0,
        "wiredWatts": 70
      }
    },
    "dimensions": {
      "widthMm": 312.6,
      "heightMm": 221.2,
      "thicknessMm": 15.5,
      "weightGrams": 1550
    },
    "releaseYear": 2026,
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "name": "MacBook Pro 14-inch (M6)",
    "category": "laptop",
    "sourceUrl": "https://www.apple.com/in/mac/",
    "visuals": {
      "backColor": "#2a2b2e",
      "screenWallpaperGradient": [
        "#ff9a9e",
        "#fad0c4"
      ],
      "lenses": 0,
      "frameColor": "#2a2b2e"
    },
    "brand": "Apple"
  },
  {
    "id": "asus-zenbook-s14-ux5406",
    "category": "laptop",
    "brand": "ASUS",
    "dimensions": {
      "widthMm": 310.3,
      "heightMm": 214.7,
      "weightGrams": 1200,
      "thicknessMm": 11.9
    },
    "releaseYear": 2024,
    "name": "Zenbook S 14 OLED (UX5406)",
    "updatedAt": "2026-12-09T15:43:33.184Z",
    "visuals": {
      "screenWallpaperGradient": [
        "#3b82f6",
        "#22d3ee"
      ],
      "frameColor": "#9ea3aa",
      "backColor": "#9ea3aa",
      "lenses": 0
    },
    "sourceUrl": "https://www.asus.com/in/laptops/for-home/zenbook/",
    "priceInr": 142990,
    "specs": {
      "battery": {
        "wiredWatts": 65,
        "wirelessWatts": 0,
        "capacity": "77 Wh"
      },
      "display": {
        "peakNits": 500,
        "type": "3K ASUS Lumina OLED",
        "resolution": "2880x1800",
        "refreshHz": 120,
        "sizeInches": 14
      },
      "connectivityAndExtras": {
        "portsOrSensors": "Thunderbolt 4, USB-C, HDMI, 3.5mm audio jack",
        "primaryFeature": "FHD IR webcam, Wi-Fi 7, Copilot+ PC"
      },
      "performance": {
        "storageGb": 512,
        "ramGb": 16,
        "chipset": "Intel Core Ultra 7 256V",
        "benchmarkScore": null
      },
      "build": {
        "frameMaterial": "Ceraluminum",
        "ip": "None"
      }
    }
  }
];
