//
function script1928(int0: number, int1: number, int2: number, int3: number, int4: number): void {
    varclient_8562 = (varclient_8562 + 1);
    var int3 = -1;
    var int4 = -1;
    if ((varclient_8559 != -1 as dbrow)) {
        int4 = dbrow_getfield(varclient_8559, 1609728, 0);
    };
    if (((int1 != -1 as dbrow) && (DB_GETROWTABLE(int1) == 394))) {
        int3 = dbrow_getfield(int1, 1613824, 0);
    };
    stack(varclient_8562);
    stack(int0);
    stack(varbitplayer_18998);
    stack((int2 + 1));
    stack(int4);
    stack(int3);
    script21448();
    stack(script19651());
    stack(PLAYERMEMBER());
    stack(CLIENTTYPE());
    stack(script2761());
    stack(varplayer_1297);
    stack(583);
    unk11836();
    return;
}