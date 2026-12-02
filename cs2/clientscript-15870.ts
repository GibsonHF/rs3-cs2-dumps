//
function script15870(): void {
    if ((script15532(0) == 1)) {
        if ((script15536() == 6)) {
            if ((varbitplayer_39917 > 30)) {
                if ((varplayer_7879 == 1)) {
                    CC_SETSIZE(264, 200, 0, 0);
                } else {
                    CC_SETSIZE(264, 300, 0, 0);
                };
            } else {
                CC_SETSIZE(264, 160, 0, 0);
            };
        } else {
            CC_SETSIZE(264, 160, 0, 0);
        };
    } else if ((varplayer_7879 != 1)) {
        CC_SETSIZE(264, 300, 0, 0);
    } else {
        CC_SETSIZE(264, 100, 0, 0);
    };
    return;
}