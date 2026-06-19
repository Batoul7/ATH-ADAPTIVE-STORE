const adaptiveConfig = {
  low: {
    animations: false,
    autoplay: false,
    countersAnimation: false,
    videoMode: "poster",
    imageQuality: "low",
    productsPerPage: 4,
    sliderSpeed: 0,
  },

  medium: {
    animations: true,
    autoplay: false,
    countersAnimation: true,
    videoMode: "lazy",
    imageQuality: "medium",
    productsPerPage: 8,
    sliderSpeed: 500,
  },

  high: {
    animations: true,
    autoplay: true,
    countersAnimation: true,
    videoMode: "full",
    imageQuality: "high",
    productsPerPage: 12,
    sliderSpeed: 650,
  },
};

export default adaptiveConfig;