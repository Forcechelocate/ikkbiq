// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import accessibleAutocomplete from 'accessible-autocomplete';

const init = () => {
  window.accessibleAutocomplete = accessibleAutocomplete;

  const exporterCreditRatingOther = document.getElementById('exporterCreditRatingOther');

  accessibleAutocomplete.enhanceSelectElement({
    selectElement: exporterCreditRatingOther,
    defaultValue: '',
  });

  return accessibleAutocomplete;
};

init();
