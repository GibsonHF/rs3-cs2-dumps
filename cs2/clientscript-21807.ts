//
function script21807(): void {
    if (((script6431() == 1) || (script15532(0) == 0))) {
        return;
    };
    IF_SETHIDE(true, comp(1465, 22));  // toplevel_v2_minimap:world_map_layer
    IF_SETHIDE(true, comp(1465, 21));  // toplevel_v2_minimap:home_teleport_layer
    IF_SETHIDE(true, comp(1465, 13));  // toplevel_v2_minimap:run_layer
    IF_SETHIDE(true, comp(1465, 23));  // toplevel_v2_minimap:clock_layer
    IF_SETHIDE(true, comp(1465, 27));  // toplevel_v2_minimap:telemetry
    stack(1);
    script21740();
    if (((varclient_3692 == 1) || (varclient_3693 == 1))) {
        return;
    };
    var int0 = -1;
    var int1 = 0;
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    switch (script15536()) {
        case 6: {
            [int0, int1, int2, int3, int4] = script15780();
            break;
        }
        case 7: {
            [int0, int1, int2, int3, int4] = script15787();
            break;
        }
        default: {
            return;
        }
    };
    stack(int3);
    stack(int4);
    script21805();
    return;
}