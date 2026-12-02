//
function script21567(): void {
    IF_SETHIDE(true, comp(1218, 243));  // skillguide:members_filter_text
    IF_SETHIDE(true, comp(1218, 246));  // skillguide:content_layer
    IF_SETHIDE(true, comp(1218, 248));  // skillguide:tooltip_layer
    IF_SETHIDE(false, comp(1218, 250));  // skillguide:tooltip_text
    IF_SETHIDE(false, comp(1218, 253));  // skillguide:tooltip_border
    IF_SETSCROLLPOS(0, 0, comp(1218, 250));  // skillguide:tooltip_text
    return;
}