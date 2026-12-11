//
function script2244(): number {
    if ((script6354(98500621) == 0)) {
        return;
    };
    var int0 = 0;
    var int1 = 0;
    if ((script1931() == 1)) {
        IF_SETHIDE(false, comp(1503, 13));  // combatv2_legacy_side:revolution_buttons
        if ((varplayer_13847 == 1)) {
            int1 = 1;
        } else {
            int0 = 1;
        };
    } else {
        IF_SETHIDE(true, comp(1503, 13));  // combatv2_legacy_side:revolution_buttons
    };
    stack(98500672);
    stack(script3215(int0));
    stack(98500676);
    return script3215(int1);
}