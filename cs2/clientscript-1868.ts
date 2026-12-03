//
function script1868(int0: number): void {
    if ((REBOOTTIMER() > 0)) {
        IF_SETHIDE(false, comp(906, 57));  // lobbyscreen:com_57
        script1870(59375675);
        IF_SETONTIMER(callback(script1869, 59375675), int0);
    };
    return;
}