//
function script1868(int0: number): void {
    if ((REBOOTTIMER() > 0)) {
        IF_SETHIDE(false, comp(906, 57));  // lobbyscreen:update_timer
        script1870(59375675);
        IF_SETONTIMER(callback(script1869, 59375675), int0);
    };
    return;
}