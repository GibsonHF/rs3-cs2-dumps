//
function script6720(): void {
    if ((DATE_RUNEDAY() < 9050)) {
        IF_SETHIDE(false, comp(1663, 0));
        IF_SETHIDE(true, comp(1663, 7));
    } else {
        IF_SETHIDE(true, comp(1663, 0));
        IF_SETHIDE(false, comp(1663, 7));
    };
    script20415();
    return;
}