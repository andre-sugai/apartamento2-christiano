TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "id": "panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_t.jpg",
  "pitch": 0,
  "partial": false,
  "audios": [
   {
    "audio": {
     "mp3Url": "media/audio_35AD8004_2579_FFD4_41C1_728E75F8B60F.mp3",
     "class": "AudioResource",
     "oggUrl": "media/audio_35AD8004_2579_FFD4_41C1_728E75F8B60F.ogg"
    },
    "id": "audio_35AD8004_2579_FFD4_41C1_728E75F8B60F",
    "autoplay": true,
    "class": "PanoramaAudio"
   }
  ],
  "frames": [
   {
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 1920,
       "width": 3840,
       "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "useHandCursor": true,
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_2AFBD5C9_2547_405C_41BC_5CFEDA06D451",
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "#FF0000",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "rollOverDisplay": false,
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "levels": [
          {
           "height": 61,
           "width": 60,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_0_0_0_map.gif",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "yaw": 57.71,
        "hfov": 11.27,
        "pitch": -9.67
       }
      ],
      "items": [
       {
        "yaw": 57.71,
        "hfov": 11.27,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 122,
           "width": 121,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -9.67
       }
      ]
     },
     {
      "useHandCursor": true,
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_359A8D67_2549_4055_4188_FF70C1C81271",
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "#FF0000",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "rollOverDisplay": false,
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "levels": [
          {
           "height": 61,
           "width": 60,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_1_0_0_map.gif",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "yaw": 28,
        "hfov": 11.27,
        "pitch": -9.67
       }
      ],
      "items": [
       {
        "yaw": 28,
        "hfov": 11.27,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 122,
           "width": 121,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -9.67
       }
      ]
     },
     {
      "useHandCursor": true,
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_356AAB07_2549_41D5_41C0_2CA7FD6E6A17",
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "#FF0000",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "rollOverDisplay": false,
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "levels": [
          {
           "height": 61,
           "width": 60,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_2_0_0_map.gif",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "yaw": -59.43,
        "hfov": 11.31,
        "pitch": -8.33
       }
      ],
      "items": [
       {
        "yaw": -59.43,
        "hfov": 11.31,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 122,
           "width": 121,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -8.33
       }
      ]
     },
     {
      "useHandCursor": true,
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_35F8950D_2548_C1D5_4198_CCFEF381A9F3",
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 4)",
        "mapColor": "#FF0000",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "rollOverDisplay": false,
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "levels": [
          {
           "height": 61,
           "width": 60,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_3_0_0_map.gif",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "yaw": -124.38,
        "hfov": 11.25,
        "pitch": -10.05
       }
      ],
      "items": [
       {
        "yaw": -124.38,
        "hfov": 11.25,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 122,
           "width": 121,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -10.05
       }
      ]
     },
     {
      "useHandCursor": true,
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "id": "overlay_35B03667_254B_4055_41C1_32265C46A757",
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "#FF0000",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "rollOverDisplay": false,
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "levels": [
          {
           "height": 61,
           "width": 60,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_4_0_0_map.gif",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "yaw": 163.24,
        "hfov": 11.42,
        "pitch": -1.86
       }
      ],
      "items": [
       {
        "yaw": 163.24,
        "hfov": 11.42,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 122,
           "width": 121,
           "url": "media/panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.86
       }
      ]
     }
    ]
   }
  ],
  "hfovMax": 120,
  "label": "pano2",
  "vfov": 180
 },
 {
  "mouseControlMode": "drag_rotation",
  "displayPlaybackBar": true,
  "gyroscopeVerticalDraggingEnabled": true,
  "class": "PanoramaPlayer",
  "id": "MainViewerPanoramaPlayer",
  "preloadEnabled": false,
  "viewerArea": "this.MainViewer",
  "touchControlMode": "drag_rotation"
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 127.2,
   "pitch": -23.1
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 102.86,
     "targetPitch": -3.14,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 162.29,
     "targetPitch": -20.29,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -128,
     "targetPitch": -4.1,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -75.24,
     "targetPitch": 12.86,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -46.29,
     "targetPitch": -9.24,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -11.24,
     "targetPitch": -7.52,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -36.19,
     "targetPitch": -46.76,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 34.67,
     "targetPitch": -8.1,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF33ECF_254B_C055_41B1_4C8338ADEA9A",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF33ECF_254B_C055_41B1_4C8338ADEA9A_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF33ECF_254B_C055_41B1_4C8338ADEA9A_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 1920,
       "width": 3840,
       "url": "media/panorama_2CF33ECF_254B_C055_41B1_4C8338ADEA9A_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF33ECF_254B_C055_41B1_4C8338ADEA9A.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano5",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -7.04,
   "pitch": -13.23
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF33ECF_254B_C055_41B1_4C8338ADEA9A_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -4.76,
     "targetPitch": 27.14,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -111.24,
     "targetPitch": 30.76,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -169.33,
     "targetPitch": -1.62,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -58.86,
     "targetPitch": -2.95,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 76,
     "targetPitch": -7.14,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF34948_254B_C05B_41A0_28F57DE50582",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF34948_254B_C05B_41A0_28F57DE50582_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF34948_254B_C05B_41A0_28F57DE50582_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 1920,
       "width": 3840,
       "url": "media/panorama_2CF34948_254B_C05B_41A0_28F57DE50582_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF34948_254B_C05B_41A0_28F57DE50582.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano4",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -128.2,
   "pitch": -8.71
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF34948_254B_C05B_41A0_28F57DE50582_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -117.52,
     "targetPitch": 7.9,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -97.71,
     "targetPitch": -58.57,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -48,
     "targetPitch": 0.48,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -38.67,
     "targetPitch": 33.81,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 22.67,
     "targetPitch": -9.43,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 165.33,
     "targetPitch": -7.9,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 171.62,
     "targetPitch": -46.76,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF330B0_254B_C0CB_41C1_335A19232B9C",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF330B0_254B_C0CB_41C1_335A19232B9C_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF330B0_254B_C0CB_41C1_335A19232B9C_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2976,
       "width": 5952,
       "url": "media/panorama_2CF330B0_254B_C0CB_41C1_335A19232B9C_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF330B0_254B_C0CB_41C1_335A19232B9C.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano3",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 24.18,
   "pitch": -26.74
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF330B0_254B_C0CB_41C1_335A19232B9C_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -8.95,
     "targetPitch": -75.9,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -13.71,
     "targetPitch": -26,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 23.05,
     "targetPitch": 21.05,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 72.38,
     "targetPitch": 25.24,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 101.9,
     "targetPitch": -29.05,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 121.33,
     "targetPitch": 0.29,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -154.67,
     "targetPitch": -16.86,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -99.43,
     "targetPitch": -4.48,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -76.76,
     "targetPitch": -21.81,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2C9F1DEA_254B_C05F_419F_535A31320D66",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2C9F1DEA_254B_C05F_419F_535A31320D66_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2C9F1DEA_254B_C05F_419F_535A31320D66_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 1920,
       "width": 3840,
       "url": "media/panorama_2C9F1DEA_254B_C05F_419F_535A31320D66_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2C9F1DEA_254B_C05F_419F_535A31320D66.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano1",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -45.82,
   "pitch": -30.95
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2C9F1DEA_254B_C05F_419F_535A31320D66_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 97.9,
     "targetPitch": -10,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 140.57,
     "targetPitch": 8.1,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -111.62,
     "targetPitch": -41.81,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -93.52,
     "targetPitch": -5.81,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -51.43,
     "targetPitch": 7.71,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF37522_254B_C1CF_41C0_C65733A7932F",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF37522_254B_C1CF_41C0_C65733A7932F_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF37522_254B_C1CF_41C0_C65733A7932F_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 1920,
       "width": 3840,
       "url": "media/panorama_2CF37522_254B_C1CF_41C0_C65733A7932F_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF37522_254B_C1CF_41C0_C65733A7932F.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano6",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 66.84,
   "pitch": -5.06
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF37522_254B_C1CF_41C0_C65733A7932F_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 93.52,
     "targetPitch": 4.48,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -129.71,
     "targetPitch": 7.71,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF2A8D0_254B_404B_41B3_7715E24B3930",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF2A8D0_254B_404B_41B3_7715E24B3930_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF2A8D0_254B_404B_41B3_7715E24B3930_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF2A8D0_254B_404B_41B3_7715E24B3930_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF2A8D0_254B_404B_41B3_7715E24B3930.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano14",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 174.36,
   "pitch": 5.44
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF2A8D0_254B_404B_41B3_7715E24B3930_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -105.33,
     "targetPitch": -3.33,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 3.62,
     "targetPitch": 1.43,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 90.48,
     "targetPitch": 5.43,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF2F21C_254B_43FB_41B1_B76036C01030",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF2F21C_254B_43FB_41B1_B76036C01030_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF2F21C_254B_43FB_41B1_B76036C01030_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF2F21C_254B_43FB_41B1_B76036C01030_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF2F21C_254B_43FB_41B1_B76036C01030.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano13",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -28.2,
   "pitch": -11.54
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF2F21C_254B_43FB_41B1_B76036C01030_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 96,
     "targetPitch": -8.67,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 131.62,
     "targetPitch": -39.33,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -124,
     "targetPitch": -8.86,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -43.62,
     "targetPitch": -9.81,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF35B1E_254B_C1F7_41B3_5CEB357EDC19",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF35B1E_254B_C1F7_41B3_5CEB357EDC19_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF35B1E_254B_C1F7_41B3_5CEB357EDC19_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF35B1E_254B_C1F7_41B3_5CEB357EDC19_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF35B1E_254B_C1F7_41B3_5CEB357EDC19.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano7",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -99.73,
   "pitch": -12.35
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF35B1E_254B_C1F7_41B3_5CEB357EDC19_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 2.86,
     "targetPitch": 3.9,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 147.81,
     "targetPitch": -18,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -174.1,
     "targetPitch": -22.57,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF2FFA8_254B_40DB_418D_B1E2F48DAAAC",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF2FFA8_254B_40DB_418D_B1E2F48DAAAC_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF2FFA8_254B_40DB_418D_B1E2F48DAAAC_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF2FFA8_254B_40DB_418D_B1E2F48DAAAC_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF2FFA8_254B_40DB_418D_B1E2F48DAAAC.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano15",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -46.48,
   "pitch": -18.17
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF2FFA8_254B_40DB_418D_B1E2F48DAAAC_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 66.29,
     "targetPitch": -11.71,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -173.14,
     "targetPitch": -12.86,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF321C1_254B_404D_41BC_899D37CAE8C1",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF321C1_254B_404D_41BC_899D37CAE8C1_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF321C1_254B_404D_41BC_899D37CAE8C1_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF321C1_254B_404D_41BC_899D37CAE8C1_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF321C1_254B_404D_41BC_899D37CAE8C1.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano8",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -44.38,
   "pitch": -17.25
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF321C1_254B_404D_41BC_899D37CAE8C1_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 111.05,
     "targetPitch": -1.05,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 19.24,
     "targetPitch": -29.62,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -8,
     "targetPitch": -9.62,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -157.33,
     "targetPitch": -9.43,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -74.67,
     "targetPitch": 15.71,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -77.9,
     "targetPitch": -36.48,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -26.29,
     "targetPitch": -12.86,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF307BE_254B_4037_41C0_9E737C45A457",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF307BE_254B_4037_41C0_9E737C45A457_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF307BE_254B_4037_41C0_9E737C45A457_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF307BE_254B_4037_41C0_9E737C45A457_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF307BE_254B_4037_41C0_9E737C45A457.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano9",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -58.28,
   "pitch": -7.68
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF307BE_254B_4037_41C0_9E737C45A457_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -24.57,
     "targetPitch": -54.57,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 75.81,
     "targetPitch": -12.1,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -48,
     "targetPitch": 8.1,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF2E564_254B_404B_41AF_16E5ADD62946",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF2E564_254B_404B_41AF_16E5ADD62946_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF2E564_254B_404B_41AF_16E5ADD62946_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF2E564_254B_404B_41AF_16E5ADD62946_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF2E564_254B_404B_41AF_16E5ADD62946.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano11",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 38.33,
   "pitch": -6.1
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF2E564_254B_404B_41AF_16E5ADD62946_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 60,
     "targetPitch": -20.29,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -122.48,
     "targetPitch": -22.76,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -77.52,
     "targetPitch": -28.29,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF32E84_254B_40CB_41AA_C7D1D3D57E0C",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF32E84_254B_40CB_41AA_C7D1D3D57E0C_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF32E84_254B_40CB_41AA_C7D1D3D57E0C_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF32E84_254B_40CB_41AA_C7D1D3D57E0C_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF32E84_254B_40CB_41AA_C7D1D3D57E0C.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano10",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -73.93,
   "pitch": -13.24
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF32E84_254B_40CB_41AA_C7D1D3D57E0C_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -107.43,
     "targetPitch": -4.86,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 74.1,
     "targetPitch": -23.9,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 143.05,
     "targetPitch": -17.62,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "id": "panorama_2CF2EBEE_254B_4057_419E_54A0EED0B640",
  "hfovMin": 60,
  "hfov": 360,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2CF2EBEE_254B_4057_419E_54A0EED0B640_t.jpg",
  "pitch": 0,
  "partial": false,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2CF2EBEE_254B_4057_419E_54A0EED0B640_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_2CF2EBEE_254B_4057_419E_54A0EED0B640_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 1608,
       "width": 3217,
       "url": "media/panorama_2CF2EBEE_254B_4057_419E_54A0EED0B640.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "class": "SphericPanoramaFrame"
   }
  ],
  "hfovMax": 120,
  "label": "pano12",
  "vfov": 180
 },
 {
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -86.29,
   "pitch": -4.38
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "id": "panorama_2CF2EBEE_254B_4057_419E_54A0EED0B640_camera",
  "initialSequence": {
   "restartMovementOnUserInteraction": false,
   "movements": [
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 45.9,
     "targetPitch": -10.19,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": 93.33,
     "targetPitch": -5.05,
     "class": "TargetPanoramaCameraMovement"
    },
    {
     "easing": "cubic_in_out",
     "path": "shortest",
     "yawSpeed": 33.25,
     "pitchSpeed": 17.05,
     "targetYaw": -131.81,
     "targetPitch": -17.05,
     "class": "TargetPanoramaCameraMovement"
    }
   ],
   "class": "PanoramaCameraSequence"
  }
 },
 {
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "camera": "this.panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF40ACA_254B_C05F_41BA_E3CADDBAA844"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "camera": "this.panorama_2CF33ECF_254B_C055_41B1_4C8338ADEA9A_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF33ECF_254B_C055_41B1_4C8338ADEA9A"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "camera": "this.panorama_2CF34948_254B_C05B_41A0_28F57DE50582_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF34948_254B_C05B_41A0_28F57DE50582"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "camera": "this.panorama_2CF330B0_254B_C0CB_41C1_335A19232B9C_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF330B0_254B_C0CB_41C1_335A19232B9C"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "camera": "this.panorama_2C9F1DEA_254B_C05F_419F_535A31320D66_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2C9F1DEA_254B_C05F_419F_535A31320D66"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "camera": "this.panorama_2CF37522_254B_C1CF_41C0_C65733A7932F_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF37522_254B_C1CF_41C0_C65733A7932F"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "camera": "this.panorama_2CF2A8D0_254B_404B_41B3_7715E24B3930_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF2A8D0_254B_404B_41B3_7715E24B3930"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "camera": "this.panorama_2CF2F21C_254B_43FB_41B1_B76036C01030_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF2F21C_254B_43FB_41B1_B76036C01030"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "camera": "this.panorama_2CF35B1E_254B_C1F7_41B3_5CEB357EDC19_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF35B1E_254B_C1F7_41B3_5CEB357EDC19"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "camera": "this.panorama_2CF2FFA8_254B_40DB_418D_B1E2F48DAAAC_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF2FFA8_254B_40DB_418D_B1E2F48DAAAC"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "camera": "this.panorama_2CF321C1_254B_404D_41BC_899D37CAE8C1_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF321C1_254B_404D_41BC_899D37CAE8C1"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
    "camera": "this.panorama_2CF307BE_254B_4037_41C0_9E737C45A457_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF307BE_254B_4037_41C0_9E737C45A457"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
    "camera": "this.panorama_2CF2E564_254B_404B_41AF_16E5ADD62946_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF2E564_254B_404B_41AF_16E5ADD62946"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
    "camera": "this.panorama_2CF32E84_254B_40CB_41AA_C7D1D3D57E0C_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF32E84_254B_40CB_41AA_C7D1D3D57E0C"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 0)",
    "camera": "this.panorama_2CF2EBEE_254B_4057_419E_54A0EED0B640_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2CF2EBEE_254B_4057_419E_54A0EED0B640"
   }
  ],
  "id": "mainPlayList",
  "class": "PlayList"
 },
 "this.audio_35AD8004_2579_FFD4_41C1_728E75F8B60F"
], "children": [
 {
  "transitionMode": "blending",
  "toolTipTextShadowBlurRadius": 3,
  "paddingRight": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "toolTipShadowHorizontalLength": 0,
  "playbackBarHeadShadowHorizontalLength": 0,
  "playbackBarBorderRadius": 0,
  "playbackBarProgressBorderColor": "#000000",
  "playbackBarHeadShadowVerticalLength": 0,
  "toolTipPaddingBottom": 4,
  "shadow": false,
  "paddingBottom": 0,
  "playbackBarHeadBorderRadius": 0,
  "toolTipOpacity": 1,
  "toolTipShadowVerticalLength": 0,
  "progressLeft": 0,
  "toolTipTextShadowOpacity": 0,
  "width": "100%",
  "playbackBarHeadBorderColor": "#000000",
  "playbackBarProgressOpacity": 1,
  "paddingTop": 0,
  "toolTipShadowSpread": 0,
  "height": "100%",
  "playbackBarBorderSize": 0,
  "playbackBarHeadShadowBlurRadius": 3,
  "toolTipPaddingRight": 6,
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarBackgroundOpacity": 1,
  "playbackBarLeft": 0,
  "toolTipFontStyle": "normal",
  "paddingLeft": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarHeadHeight": 15,
  "playbackBarHeadBorderSize": 0,
  "playbackBarHeadShadowColor": "#000000",
  "progressRight": 0,
  "progressOpacity": 1,
  "progressBarBorderColor": "#000000",
  "toolTipFontColor": "#606060",
  "progressBarBackgroundColorDirection": "vertical",
  "progressBarBackgroundColorRatios": [
   0
  ],
  "toolTipFontWeight": "normal",
  "top": 0,
  "toolTipFontFamily": "Arial",
  "id": "MainViewer",
  "playbackBarHeadOpacity": 1,
  "playbackBarHeadShadow": true,
  "toolTipBorderSize": 1,
  "progressBackgroundColorDirection": "vertical",
  "class": "ViewerArea",
  "toolTipPaddingTop": 4,
  "progressBackgroundOpacity": 1,
  "minHeight": 50,
  "playbackBarBottom": 5,
  "toolTipPaddingLeft": 6,
  "toolTipShadowOpacity": 1,
  "playbackBarOpacity": 1,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "borderRadius": 0,
  "progressBorderColor": "#000000",
  "progressBarOpacity": 1,
  "minWidth": 100,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "progressBottom": 0,
  "progressHeight": 10,
  "toolTipBackgroundColor": "#F6F6F6",
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "playbackBarHeight": 10,
  "toolTipBorderRadius": 3,
  "toolTipFontSize": 12,
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "progressBorderSize": 0,
  "playbackBarHeadWidth": 6,
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressBorderSize": 0,
  "playbackBarBackgroundColorDirection": "vertical",
  "toolTipTextShadowColor": "#000000",
  "left": 0,
  "playbackBarRight": 0,
  "progressBorderRadius": 0,
  "progressBarBorderRadius": 0,
  "toolTipShadowBlurRadius": 3,
  "borderSize": 0,
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "progressBarBorderSize": 0,
  "playbackBarProgressBorderRadius": 0,
  "playbackBarHeadShadowOpacity": 0.7,
  "toolTipBorderColor": "#767676",
  "toolTipShadowColor": "#333333"
 },
 {
  "bottom": 0,
  "right": 0,
  "gap": 10,
  "scrollBarColor": "#000000",
  "paddingRight": 0,
  "scrollBarOpacity": 0.5,
  "class": "Container",
  "horizontalAlign": "center",
  "minHeight": 20,
  "shadow": false,
  "overflow": "visible",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "children": [
   {
    "layout": "horizontal",
    "id": "Button_683BF306_65C3_BF6F_41B4_52A2CDEC9B24",
    "backgroundColor": [
     "#5794FE",
     "#0065CD"
    ],
    "textDecoration": "none",
    "paddingRight": 0,
    "class": "Button",
    "mode": "toggle",
    "horizontalAlign": "center",
    "shadowSpread": 1,
    "shadowBlurRadius": 6,
    "minHeight": 0,
    "iconWidth": 40,
    "backgroundColorDirection": "vertical",
    "shadow": false,
    "fontColor": "#FFFFFF",
    "iconBeforeLabel": true,
    "rollOverIconWidth": 40,
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "rollOverIconHeight": 40,
    "minWidth": 0,
    "paddingBottom": 0,
    "fontWeight": "normal",
    "verticalAlign": "middle",
    "pressedIconHeight": 40,
    "fontFamily": "Arial",
    "borderColor": "#000000",
    "backgroundColorRatios": [
     0,
     1
    ],
    "cursor": "hand",
    "pressedBackgroundOpacity": 0,
    "width": 85.5,
    "height": 101.5,
    "paddingTop": 0,
    "gap": 0,
    "pressedIconWidth": 40,
    "shadowColor": "#000000",
    "fontSize": 12,
    "fontStyle": "normal",
    "paddingLeft": 0,
    "borderSize": 0,
    "iconHeight": 40,
    "iconURL": "skin/Button_683BF306_65C3_BF6F_41B4_52A2CDEC9B24.png",
    "pressedIconURL": "skin/Button_683BF306_65C3_BF6F_41B4_52A2CDEC9B24_pressed.png",
    "rollOverBackgroundOpacity": 0
   }
  ],
  "minWidth": 20,
  "paddingBottom": 0,
  "contentOpaque": false,
  "verticalAlign": "bottom",
  "scrollBarWidth": 10,
  "scrollBarVisible": "rollOver",
  "height": 200,
  "paddingTop": 0,
  "paddingLeft": 0,
  "left": 0,
  "borderSize": 0,
  "scrollBarMargin": 2,
  "layout": "horizontal"
 },
 {
  "layout": "horizontal",
  "rollOverBackgroundOpacity": 0,
  "id": "Button_686FEDFB_65C1_CAA5_41C3_CC04251A328A",
  "backgroundColor": [
   "#5794FE",
   "#0065CD"
  ],
  "textDecoration": "none",
  "paddingRight": 0,
  "class": "Button",
  "mode": "push",
  "horizontalAlign": "center",
  "shadowSpread": 1,
  "shadowBlurRadius": 6,
  "minHeight": 0,
  "iconWidth": 40,
  "backgroundColorDirection": "vertical",
  "pressedIconURL": "skin/Button_686FEDFB_65C1_CAA5_41C3_CC04251A328A_pressed.png",
  "fontColor": "#FFFFFF",
  "iconBeforeLabel": true,
  "rollOverIconWidth": 40,
  "shadow": false,
  "backgroundOpacity": 0,
  "rollOverIconHeight": 40,
  "borderRadius": 0,
  "fontFamily": "Arial",
  "minWidth": 0,
  "paddingBottom": 0,
  "fontWeight": "normal",
  "verticalAlign": "middle",
  "pressedIconHeight": 40,
  "rollOverIconURL": "skin/Button_686FEDFB_65C1_CAA5_41C3_CC04251A328A_rollover.png",
  "borderColor": "#000000",
  "click": "this.loadFromCurrentMediaPlayList(this.mainPlayList, -1)",
  "backgroundColorRatios": [
   0,
   1
  ],
  "cursor": "hand",
  "pressedBackgroundOpacity": 0,
  "width": 40,
  "height": 40,
  "paddingTop": 0,
  "gap": 0,
  "pressedIconWidth": 40,
  "shadowColor": "#000000",
  "fontSize": 12,
  "fontStyle": "normal",
  "paddingLeft": 0,
  "left": "2.27%",
  "borderSize": 0,
  "iconURL": "skin/Button_686FEDFB_65C1_CAA5_41C3_CC04251A328A.png",
  "iconHeight": 40,
  "top": "42.56%"
 },
 {
  "layout": "horizontal",
  "right": "1.62%",
  "id": "Button_69745B52_65C1_4FE4_41C4_4A2337738AE1",
  "backgroundColor": [
   "#5794FE",
   "#0065CD"
  ],
  "textDecoration": "none",
  "paddingRight": 0,
  "class": "Button",
  "mode": "push",
  "horizontalAlign": "center",
  "shadowSpread": 1,
  "shadowBlurRadius": 6,
  "minHeight": 0,
  "iconWidth": 40,
  "backgroundColorDirection": "vertical",
  "fontColor": "#FFFFFF",
  "iconBeforeLabel": true,
  "rollOverIconWidth": 40,
  "shadow": false,
  "backgroundOpacity": 0,
  "rollOverIconHeight": 40,
  "borderRadius": 0,
  "fontFamily": "Arial",
  "minWidth": 0,
  "paddingBottom": 0,
  "fontWeight": "normal",
  "verticalAlign": "middle",
  "pressedIconHeight": 40,
  "rollOverIconURL": "skin/Button_69745B52_65C1_4FE4_41C4_4A2337738AE1_rollover.png",
  "borderColor": "#000000",
  "click": "this.loadFromCurrentMediaPlayList(this.mainPlayList, 1)",
  "backgroundColorRatios": [
   0,
   1
  ],
  "cursor": "hand",
  "pressedBackgroundOpacity": 0,
  "width": 40.05,
  "height": 40.5,
  "paddingTop": 0,
  "gap": 0,
  "pressedIconWidth": 40,
  "shadowColor": "#000000",
  "fontSize": 12,
  "fontStyle": "normal",
  "paddingLeft": 0,
  "rollOverBackgroundOpacity": 0,
  "borderSize": 0,
  "iconHeight": 40,
  "iconURL": "skin/Button_69745B52_65C1_4FE4_41C4_4A2337738AE1.png",
  "pressedIconURL": "skin/Button_69745B52_65C1_4FE4_41C4_4A2337738AE1_pressed.png",
  "top": "42.56%"
 }
], 
 "start": "this.mainPlayList.set('selectedIndex', 0)",
 "id": "rootPlayer",
 "scripts": {
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "resumeGlobalAudios": function(caller){  if(window.currentGlobalAudiosActionCaller && window.currentGlobalAudiosActionCaller != caller) return; window.currentGlobalAudiosActionCaller = undefined; var audios = window.currentGlobalAudios; if(!audios) return; for(var audio in audios){ audios[audio].play(); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "registerKey": function(key, value){  window[key] = value; },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "pauseGlobalAudios": function(caller){  var audios = window.currentGlobalAudios; window.currentGlobalAudiosActionCaller = caller; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(a.get('state') == 'playing') a.pause(); } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var self = this; var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, self); playList.unbind('change', changePlayListFunction, self); } }; if(endFunction){ var playListItem = playList.get('items')[index]; var playListItemClass = playListItem.get('class'); if(playListItemClass == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "existsKey": function(key){  return key in window; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('text') == '' || component.get('text') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller){  var audios = window.currentGlobalAudios; if(!audios) return; var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('visible', true); htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('visible', false); htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "autotriggerAtStart": function(player, callback){  var stateChangeFunction = function(event){ if(event.data.state == 'playing'){ callback(); player.unbind('stateChange', stateChangeFunction, this); } }; player.bind('stateChange', stateChangeFunction, this); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else if(player.get('state') == 'playing') { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "getKey": function(key){  return window[key]; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "startPanoramaWithCamera": function(panorama, camera){  var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == panorama && item.get('class') == 'PanoramaPlayListItem'){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { var restoreCameraOnStop = function(){ for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); } restoreItems[0].item.unbind('stop', restoreCameraOnStop, this); }; restoreItems[0].item.bind('stop', restoreCameraOnStop, this); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); }; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "unregisterKey": function(key){  delete window[key]; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } }
 },
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "scrollBarOpacity": 0.5,
 "class": "Player",
 "gap": 10,
 "minHeight": 20,
 "shadow": false,
 "backgroundPreloadEnabled": true,
 "horizontalAlign": "left",
 "borderRadius": 0,
 "vrPolyfillScale": 0.5,
 "paddingBottom": 0,
 "contentOpaque": false,
 "verticalAlign": "top",
 "overflow": "visible",
 "minWidth": 20,
 "scrollBarWidth": 10,
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "paddingTop": 0,
 "height": "100%",
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "borderSize": 0,
 "layout": "absolute",
 "mouseWheelEnabled": true,
 "buttonToggleMute": "this.Button_683BF306_65C3_BF6F_41B4_52A2CDEC9B24"
})