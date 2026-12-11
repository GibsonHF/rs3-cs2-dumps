//
function script11345(int0: number, int1: number): void {
    if ((IF_FIND(int1) == 1)) {
        CC_SETMAXLINES(3);
    };
    script11346(int0);
    if ((varbitplayer_27168 == 1)) {
        IF_SETHIDE(false, comp(1503, 16));  // combatv2_legacy_side:sp_attack_button
        script11348();
    } else {
        IF_SETHIDE(true, comp(1503, 16));  // combatv2_legacy_side:sp_attack_button
    };
    return;
}