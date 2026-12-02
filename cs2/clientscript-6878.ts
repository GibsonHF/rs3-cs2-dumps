//
function script6878(): void {
    var int0 = 13783;
    var int1 = 13782;
    if ((varbitplayer_688 == 0)) {
        IF_SETTRANS(160, comp(1311, 521));  // mtxmgt:felix_claim_button
        IF_SETONMOUSEOVER(callback(), comp(1311, 517));  // mtxmgt:hair_options
        IF_SETONMOUSELEAVE(callback(), comp(1311, 517));  // mtxmgt:hair_options
    } else {
        IF_SETTRANS(0, comp(1311, 521));  // mtxmgt:felix_claim_button
        IF_SETONMOUSEOVER(callback(script44, -2147483645, int0), comp(1311, 517));  // mtxmgt:hair_options
        IF_SETONMOUSELEAVE(callback(script44, -2147483645, int1), comp(1311, 517));  // mtxmgt:hair_options
    };
    return;
}