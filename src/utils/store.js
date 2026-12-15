/**
 * AstroVeda - Central Store
 * Persists user charts and preferences (localStorage only; nothing leaves the device)
 */

const defaultBirth = {
  name: 'AstroVeda Seeker',
  date: '1995-10-24',
  time: '10:30',
  latitude: 28.6139,
  longitude: 77.2090,
  city: 'New Delhi, India',
  timezone: 5.5,
  gender: 'male',
  ayanamsa: 'LAHIRI'
};

export const store = {
  currentKundali: null,
  currentNumerology: null,
  chartStyle: localStorage.getItem('astroveda_chart_style') || 'north',

  saveBirthDetails(details) {
    localStorage.setItem('astroveda_birth', JSON.stringify(details));
  },

  getSavedBirthDetails() {
    try {
      const saved = localStorage.getItem('astroveda_birth');
      return saved ? JSON.parse(saved) : defaultBirth;
    } catch (e) {
      return defaultBirth;
    }
  },

  setChartStyle(style) {
    this.chartStyle = style;
    localStorage.setItem('astroveda_chart_style', style);
  }
};
