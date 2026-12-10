const filters = document.querySelector('#articles .wk-filters');

if (filters) {
  const options = [...filters.querySelectorAll('a, button')];
  const dropdown = document.createElement('details');
  dropdown.className = 'bl-filter-menu';
  const summary = document.createElement('summary');
  const label = document.createElement('span');
  summary.append(label);
  dropdown.append(summary);

  const choices = document.createElement('div');
  choices.className = 'bl-filter-menu__choices';
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', 'Filter articles by topic');

  const menuOptions = options.map(option => {
    const menuOption = option.cloneNode(true);
    menuOption.removeAttribute('data-filter');
    if (option.matches('button')) {
      menuOption.addEventListener('click', () => {
        option.click();
        dropdown.open = false;
        summary.focus();
      });
    }
    choices.append(menuOption);
    return menuOption;
  });

  function updateSelection() {
    options.forEach((option, index) => {
      const pressed = option.getAttribute('aria-pressed');
      if (pressed !== null) menuOptions[index].setAttribute('aria-pressed', pressed);
    });
    const selected = options.find(option => option.matches('[aria-pressed="true"], [aria-current="page"]')) ?? options[0];
    const name = selected.firstChild.textContent.trim();
    const count = selected.querySelector('em')?.cloneNode(true);
    label.replaceChildren(name === 'All' ? 'All topics' : name);
    if (count) label.append(count);
  }

  dropdown.append(choices);
  updateSelection();
  new MutationObserver(updateSelection).observe(filters, {
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-pressed'],
  });

  dropdown.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dropdown.open) {
      event.preventDefault();
      dropdown.open = false;
      summary.focus();
    }
  });

  filters.before(dropdown);
}
