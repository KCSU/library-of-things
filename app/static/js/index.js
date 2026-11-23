let selectedItemId = null;
let selectedItemTitle = '';

function showConfirmOverlay(item) {
  selectedItemId = item.id;
  selectedItemTitle = item.title;

  $('.item-title-labels').text(selectedItemTitle);
  $('.loan-terms-labels').text(item.loan_terms);
  $('.permanent-labels').toggleClass('hidden', !item.is_permanent);
  $('.returnable-labels').toggleClass('hidden', !!item.is_permanent);
  $('#request-count').attr('max', item.available_count).val(1);
  $('#request-count-max').text(item.available_count);

  revealOverlay();
}

// Keep the count a whole number between 1 and what's available.
function clampRequestCount() {
  const input = $('#request-count');
  const max = Number(input.attr('max'));
  const count = Math.min(max, Math.max(1, Math.round(Number(input.val())) || 1));
  input.val(count);
  return count;
}

$(document).ready(function() {
  $('#request-count').on('change', clampRequestCount);
});

function requestItem() {
  if (!selectedItemId) {
    alert('No item selected');
    return;
  }

  const count = clampRequestCount();
  post(`/items/${selectedItemId}/request`, { count })
    .then(() => {
      dismissOverlay();
      alert('Item request submitted successfully! Someone will be in touch via email soon.');
      location.reload();
    })
    .catch(err => {
      alert('Error: ' + err.message);
    });
}