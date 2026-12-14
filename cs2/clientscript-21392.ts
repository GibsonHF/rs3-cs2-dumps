//
function script21392(): void {
    if ((int0 == -1 as dbrow)) {
        script21395();
        return;
    };
    var int4 = DB_GETFIELDCOUNT(int0, 1609872);
    if ((int4 <= 0)) {
        script21395();
        return;
    };
    var int1 = script12377(int1, 0, (int4 - 1));
    script9554(81592323, 81592333, 81592324, `Path: ${dbrow_getfield(int0, 1609744, 0)}`, 21218);
    stack(int2);
    stack(int3);
    stack(int0);
    script21397();
    if ((int0 != varclient_8559)) {
        varclient_8559 = int0;
    };
    if ((int1 != varbitclient_14894)) {
        varbitclient_14894 = int1;
    };
    IF_SETHIDE(false, comp(1245, 2));  // adventure_guide_path_embed:mainmodal_window
    stack(varclient_8559);
    stack(0);
    script21399();
    stack(dbrow_getfield(int0, 1609876, int1));
    script21404();
    return;
}