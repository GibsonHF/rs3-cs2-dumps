//
function script21320(): void {
    if ((int3 == -1)) {
        return;
    };
    stack(int3);
    script3828();
    var string0 = [];
    if ((STRING_LENGTH(string0) > 0)) {
        script10943(string0, int0);
        return;
    };
    SOUND_VORBIS_VOLUME(36961 as vorbis, 1, 0, 200);
    var int4 = varbitclient_14894;
    if (((int3 != varclient_8559) || (int4 >= DB_GETFIELDCOUNT(int3, 1609872)))) {
        int4 = script19840(int3);
    };
    varbitclient_14894 = int4;
    if (((int3 == -1) || (IF_FIND(comp(1245, 2)) == 0))) {  // adventure_guide_path_embed:mainmodal_window
        script21395();
        return;
    };
    IF_SETHIDE(false, comp(1628, 10));  // adventure_guide_paths:path_layer
    stack(int3);
    stack(int4);
    stack(106692618);
    stack(106692620);
    script21392();
    stack(11005);
    stack(int3);
    stack(int4);
    script3830();
    script21447();
    return;
}