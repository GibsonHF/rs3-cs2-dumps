//
function script2591(int0: number, int1: number, int2: number): void {
    if ((varplayer_8331 == -1 as dbrow)) {
        script12478("Error, unable to find a material dbrow in smithing_interface_re_draw");
        return;
    };
    if ((int0 != -1 as dbrow)) {
        varplayer_8332 = int0;
    };
    if ((int1 != -1 as obj)) {
        varplayer_8333 = int1;
    };
    if ((int2 != -1)) {
        varbitplayer_43239 = int2;
    };
    script2584(varplayer_8331, 2424837, 2424846, 2424847, 2424848, 2424857, 2424858, 2424859, 2424868, 2424869, 2424870, 2424879, 2424880, 2424881, 2424890, 2424891, 3, 0);
    script2584(varplayer_8332, 2424909, 2424918, 2424919, 2424920, 2424929, 2424930, 2424931, 2424940, 2424941, 2424942, 2424951, 2424952, 2424953, 2424962, 2424963, 4, 0);
    script2598();
    return;
}