//
function script9082(int0: number, int1: number, int2: number, int3: number): void {
    if ((int3 == 1)) {
        if ((varbitplayer_44846 == 1)) {
            CC_SETGRAPHIC(18863 as graphic);
            return;
        };
        if ((varbitplayer_44847 == 1)) {
            CC_SETGRAPHIC(23788 as graphic);
            return;
        };
        if ((varbitplayer_44848 == 1)) {
            CC_SETGRAPHIC(23783 as graphic);
            return;
        };
    };
    switch (int0) {
        case 11: {
            script3824(int1);
            script21328();
            return;
        }
        case 12: {
            stack(int1);
            script3827();
            script21327();
            return;
        }
        case 13: {
            stack(int1);
            script21669();
            stack(2);
            stack(0);
            stack(-1);
            script21323();
            return;
        }
    };
    var int4 = script9408(int0, int1, int2);
    CC_SETGRAPHIC(int4);
    return;
}