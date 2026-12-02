//
function script21381(): void {
    if ((CC_FINDBYCATEGORY(comp(870, 8), int1, 1) == 1)) {  // trh56_dragon_pendant_metalic_abilities:ability2
        unk11234();
        CC_BUTTON_SETTOGGLED(script6430());
    };
    script21378();
    if (BRANCH_EQUALS(1)) {
        return;
    };
    if ((varclient_8560 == 1)) {
        return;
    };
    var int2 = 57016357;
    var int3 = 57016330;
    var int4 = IF_GETX(int2);
    var int5 = IF_GETY(int2);
    SOUND_VORBIS_VOLUME(56683 as vorbis, 1, 0, 140);
    SOUND_VORBIS_VOLUME(44026 as vorbis, 1, 3, 130);
    if ((varclient_8561 > int1)) {
        varclient_8561 = int1;
        varclient_8560 = 1;
        stack(21370);
        stack(int4);
        stack(int5);
        stack(int4);
        stack((int5 - 650));
        stack(0);
        stack(20);
        stack(int1);
        stack(1);
        stack(0);
        IF_SETONTIMER("iiiiiiiii", int3);
    } else if ((varclient_8561 < int1)) {
        varclient_8561 = int1;
        varclient_8560 = 1;
        stack(21370);
        stack(int4);
        stack(int5);
        stack(int4);
        stack((int5 + 650));
        stack(0);
        stack(20);
        stack(int1);
        stack(1);
        stack(1);
        IF_SETONTIMER("iiiiiiiii", int3);
    };
    script1928(11002, -1, int1);
    return;
}