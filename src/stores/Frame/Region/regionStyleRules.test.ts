import {REGION_STYLE_RULES} from "./regionStyleRules";

const PREFERENCES_SCHEMA = require("carta-schemas/preferences_schema_2.json");

test("the styles that have a preference have the limits of the preferences schema", () => {
    const {region, compass} = REGION_STYLE_RULES;
    const limitsOfPreference = (key: string) => ({min: PREFERENCES_SCHEMA.properties[key].minimum, max: PREFERENCES_SCHEMA.properties[key].maximum});
    expect(region.lineWidth).toMatchObject(limitsOfPreference("regionLineWidth"));
    expect(region.lineWidth).toMatchObject(limitsOfPreference("annotationLineWidth"));
    expect(region.dashLength).toMatchObject(limitsOfPreference("regionDashLength"));
    expect(region.dashLength).toMatchObject(limitsOfPreference("annotationDashLength"));
    expect(compass.northTextOffset).toMatchObject(limitsOfPreference("regionLabelOffset"));
});
