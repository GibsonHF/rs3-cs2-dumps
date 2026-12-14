//
function script21567(): void {
    IF_SETHIDE(true, comp(1218, 243));  // skillguide:loading_text
    IF_SETHIDE(true, comp(1218, 246));  // skillguide:entry_list_scroll_layer
    IF_SETHIDE(true, comp(1218, 248));  // skillguide:entry_list_scrollbar_layer
    IF_SETHIDE(false, comp(1218, 250));  // skillguide:overview_scroll_layer
    IF_SETHIDE(false, comp(1218, 253));  // skillguide:overview_scrollbar_layer
    IF_SETSCROLLPOS(0, 0, comp(1218, 250));  // skillguide:overview_scroll_layer
    stack(21564);
    stack(0);
    IF_SETONTIMER("i", comp(1218, 250));  // skillguide:overview_scroll_layer
    return;
}