//
function script6720(): void {
    if ((DATE_RUNEDAY() < 9050)) {
        IF_SETHIDE(false, comp(1663, 0));  // christmas_weekends:event_coming_soon
        IF_SETHIDE(true, comp(1663, 7));  // christmas_weekends:winter_weeks_layer
    } else {
        IF_SETHIDE(true, comp(1663, 0));  // christmas_weekends:event_coming_soon
        IF_SETHIDE(false, comp(1663, 7));  // christmas_weekends:winter_weeks_layer
    };
    script20415();
    return;
}