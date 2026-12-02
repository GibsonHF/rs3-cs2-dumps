//[clientscript,topstat_run_button_init]
function script1315(int0: number): void {
    if ((int0 == comp(1465, 15))) {  // toplevel_v2_minimap:run_background
        stack(21794);
        stack(-2147483645);
        stack(-2147483643);
        stack(-2147483642);
        stack(-2147483641);
        IF_SETONDRAGCOMPLETE("iiii", comp(1465, 19));  // toplevel_v2_minimap:run_graphic
    };
    varclient_119 = varplayer_463;
    IF_SETONVARTRANSMIT(callback(script1316, int0, 463, 1), int0);
    IF_SETONOP(callback(script1534, int0, -2147483644), int0);
    script1741(int0);
    return;
}