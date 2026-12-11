//
function script5694(): void {
    if ((WORLDLIST_FETCH() == 0)) {
        return;
    };
    IF_SETONTIMER(callback(), comp(906, 7));  // lobbyscreen:forced_worldlist_transmit_timer
    var string0 = "";
    var int0 = 0;
    var string1 = "";
    if ((varplayer_1747 > 0)) {
        [int0, string1, int0, string1, int0, int0, string0] = WORLDLIST_SPECIFIC(varplayer_1747);
        if ((unk11027(varplayer_1747, string0) == 1)) {
            script3116();
        };
        varplayer_1747 = 0;
    };
    return;
}