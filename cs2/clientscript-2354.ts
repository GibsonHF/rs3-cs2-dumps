//
function script2354(): void {
    switch (varbitplayer_16464) {
        case 1: {
            IF_SETHIDE(true, comp(906, 149));  // lobbyscreen:under_13
            IF_SETHIDE(true, comp(906, 100));  // lobbyscreen:windowmode_confirm
            IF_SETONVARTRANSMIT(callback(), comp(906, 0));  // lobbyscreen:base
            break;
        }
        case 2: {
            script5940();
            break;
        }
        default: {
            return;
        }
    };
    return;
}