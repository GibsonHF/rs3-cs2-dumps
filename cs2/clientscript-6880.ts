//
function script6880(): void {
    var int0 = 13784 as graphic;
    var int1 = 13786 as graphic;
    var int2 = 13785 as graphic;
    var int3 = 13782 as graphic;
    var int4 = 13783;
    if (((varbitplayer_674 == -1) || (varbitplayer_674 == 1023))) {
        IF_SETGRAPHIC(int3, comp(1311, 516));  // mtxmgt:com_516
        IF_SETGRAPHIC(int3, comp(1311, 517));  // mtxmgt:hair_options
        IF_SETONMOUSEOVER(callback(), comp(1311, 516));  // mtxmgt:com_516
        IF_SETONMOUSELEAVE(callback(), comp(1311, 516));  // mtxmgt:com_516
        IF_SETONMOUSEOVER(callback(), comp(1311, 517));  // mtxmgt:hair_options
        IF_SETONMOUSELEAVE(callback(), comp(1311, 517));  // mtxmgt:hair_options
    } else if ((varbitplayer_687 == 0)) {
        IF_SETONMOUSEOVER(callback(), comp(1311, 516));  // mtxmgt:com_516
        IF_SETONMOUSELEAVE(callback(), comp(1311, 516));  // mtxmgt:com_516
        IF_SETGRAPHIC(int3, comp(1311, 517));  // mtxmgt:hair_options
        if ((varbitplayer_688 == 1)) {
            IF_SETGRAPHIC(int0, comp(1311, 516));  // mtxmgt:com_516
            IF_SETONMOUSEOVER(callback(script44, -2147483645, int4), comp(1311, 517));  // mtxmgt:hair_options
            IF_SETONMOUSELEAVE(callback(script44, -2147483645, int3), comp(1311, 517));  // mtxmgt:hair_options
        } else {
            IF_SETGRAPHIC(int1, comp(1311, 516));  // mtxmgt:com_516
        };
    } else {
        IF_SETGRAPHIC(int3, comp(1311, 516));  // mtxmgt:com_516
        IF_SETONMOUSEOVER(callback(script44, -2147483645, int4), comp(1311, 516));  // mtxmgt:com_516
        IF_SETONMOUSELEAVE(callback(script44, -2147483645, int3), comp(1311, 516));  // mtxmgt:com_516
        IF_SETGRAPHIC(int2, comp(1311, 517));  // mtxmgt:hair_options
        IF_SETONMOUSEOVER(callback(), comp(1311, 517));  // mtxmgt:hair_options
        IF_SETONMOUSELEAVE(callback(), comp(1311, 517));  // mtxmgt:hair_options
    };
    return;
}