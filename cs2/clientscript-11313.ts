//
function script11313(int0: number, int1: number): void {
    var int2 = script20655();
    var int3 = 0;
    if ((varclient_4782 != int1)) {
        int3 = 1;
        varbitclient_49985 = int2;
        varclient_6966 = int2;
    };
    varclient_4781 = int0;
    varclient_4782 = int1;
    if ((int1 == 1)) {
        script8871(0);
        varclient_41 = 0;
        if ((varclient_1037 < 189)) {
            varclient_1037 = 189;
        };
        script8267();
        script1998();
        script435(5);
        script2466();
    } else {
        script8871(1);
        script8267();
        script1998();
        script6731(1, 0);
        if ((varclient_4108 == 5)) {
            script435(8);
        };
        if ((varbitplayer_223 == 1)) {
            IF_SETHIDE(false, comp(745, 7));  // statusicons:xpx2smallbuttonlayer
        };
        script2466();
    };
    if ((int3 == 1)) {
        if ((script20655() != int2)) {
            script16003(int2);
        };
        script8110(1003);
    };
    if ((IF_FIND(comp(1503, 16)) == 1)) {  // combatv2_legacy_side:sp_attack_button
        if ((varbitplayer_27168 == 1)) {
            IF_SETHIDE(false, comp(1503, 16));  // combatv2_legacy_side:sp_attack_button
        } else {
            IF_SETHIDE(true, comp(1503, 16));  // combatv2_legacy_side:sp_attack_button
        };
    };
    return;
}