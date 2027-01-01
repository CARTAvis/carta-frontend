import {CARTA} from "carta-protobuf";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable, reaction} from "mobx";

import {MultiProfileCategory, Polarizations, RegionId} from "enums";
import {GetFluxDensityFromSum, type IntensityConfig, IsIntensityUnitShowable, type LineKey, type LineOption, POLARIZATION_LABELS, ShouldUseSumForFluxDensity, VALID_COORDINATES} from "models";
import {EXTRA_STATISTICS_TYPES, STATISTICS_NAME_MAP, type StatsDisplayType, StatsTypeString, SUPPORTED_STATISTICS_TYPES} from "models/StatisticsDefinition/StatisticsDefinition";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {stokesSelectionOf} from "stores/ImageGeneration/ImageSelections";
import {stokesOfCoordinate} from "stores/RegionAnalysis/RegionAnalysisStore";
import {type StatsConfig} from "stores/RegionAnalysis/RegionRequirements";
import type {ShownSpectralProfile} from "stores/SpectralProfileStore/SpectralProfileStore";
import {ACTIVE_FILE_ID, SpectralProfileWidgetStore} from "stores/Widgets";
import {AUTO_COLOR_OPTIONS} from "utilities";

interface ProfileConfig {
    fileId: number | undefined;
    regionId: number | null;
    regionName: string | undefined;
    statsType: CARTA.StatsType;
    coordinate: string;
    colorKey: LineKey | undefined;
    label: {image: string | undefined; plot: string};
}

interface SpectralConfig extends StatsConfig {
    fileId: number | undefined;
    regionId: number | null;
}

const MAXIMUM_PROFILES = 16;
const SPECTRAL_STATISTICS_ORDER = [...SUPPORTED_STATISTICS_TYPES].sort((a, b) => a - b).concat(EXTRA_STATISTICS_TYPES);

export function getProfilesPlotName(profiles: {imageName: string | undefined; regionName: string | undefined; statsType: CARTA.StatsType; coordinate: string}[]): {image: string; plot: string} {
    const images: (string | undefined)[] = [];
    const regions: (string | undefined)[] = [];
    const statTypes: string[] = [];
    const coordinates: (string | undefined)[] = [];
    profiles.forEach((profile, index) => {
        const previous = profiles[index - 1];
        if (index === 0 || previous.imageName !== profile.imageName) {
            images.push(profile.imageName);
        }
        if (index === 0 || previous.regionName !== profile.regionName) {
            regions.push(profile.regionName);
        }
        if (index === 0 || previous.statsType !== profile.statsType) {
            statTypes.push(StatsTypeString(profile.statsType));
        }
        if (index === 0 || previous.coordinate !== profile.coordinate) {
            coordinates.push(POLARIZATION_LABELS.get(profile.coordinate.slice(0, profile.coordinate.length - 1)));
        }
    });
    const plot = `Z-profile-${regions.join(",")}-Statistic_${statTypes.join(",")}-Coordinate_${coordinates.join(",")}`.replace(/\s/g, "_");
    return {image: images.join(","), plot};
}

type Profile = {
    fileId: number | undefined;
    regionId: number | null;
    channelValues: number[];
    channelSecondaryValues: number[];
    data: ShownSpectralProfile | null | undefined;
    colorKey: LineKey | undefined;
    label: {
        image: string | undefined;
        plot: string;
    };
    exportName: string;
    intensityConfig: IntensityConfig;
    intensityUnit: string | undefined;
    /** The statistic that the profile shows. It is the sum for a region without an area. */
    statsType: CARTA.StatsType;
    isFluxDensityDerivedFromSum: boolean;
};

export class SpectralProfileSelectionStore {
    // profile selection
    @observable activeProfileCategory: MultiProfileCategory = MultiProfileCategory.NONE;
    @observable selectedFileIds: number[] = [];
    @observable selectedRegionIds: number[] = [];
    @observable selectedStatsTypes: CARTA.StatsType[] = [];
    @observable selectedCoordinates: string[] = [];

    private readonly widgetStore: SpectralProfileWidgetStore;
    private readonly defaultCoordinate: string;
    private readonly disposers: IReactionDisposer[] = [];

    // getFormattedSpectralConfigs() is a simple converter to transform this.profileConfigs to SpectralConfig,
    // and SpectralConfig is specially for calculateRequirementsMap in SpectralProfileWidgetStore.
    // P.S. this.profileConfigs has the key statType & SpectralConfig has the key statsType's'
    public getFormattedSpectralConfigs = (): SpectralConfig[] => {
        const formattedSpectralConfigs: SpectralConfig[] = [];
        const profileConfigs = this.profileConfigs;
        if (profileConfigs?.length > 0) {
            if (this.activeProfileCategory === MultiProfileCategory.STATISTIC) {
                const statsTypes = Array.from(new Set(profileConfigs.map(profileConfig => this.getRequiredStatsType(profileConfig))));
                formattedSpectralConfigs.push({
                    fileId: profileConfigs[0].fileId,
                    regionId: profileConfigs[0].regionId,
                    statsTypes: statsTypes,
                    coordinate: profileConfigs[0].coordinate
                });
            } else {
                profileConfigs.forEach(profileConfig => {
                    formattedSpectralConfigs.push({
                        fileId: profileConfig.fileId,
                        regionId: profileConfig.regionId,
                        statsTypes: [this.getRequiredStatsType(profileConfig)],
                        coordinate: profileConfig.coordinate
                    });
                });
            }
        }
        return formattedSpectralConfigs;
    };

    private getTargetIntensityUnit = (frame: FrameStore): string | undefined => {
        return this.activeProfileCategory === MultiProfileCategory.IMAGE ? this.widgetStore.intensityUnit : frame.intensityUnit;
    };

    private getRequiredStatsType = (profileConfig: ProfileConfig, frame = AppStore.Instance.getFrame(profileConfig.fileId ?? NaN)): CARTA.StatsType => {
        const unitTo = frame && this.getTargetIntensityUnit(frame);
        if (profileConfig.statsType !== CARTA.StatsType.FluxDensity || !frame || !unitTo) {
            return profileConfig.statsType;
        }
        return ShouldUseSumForFluxDensity(frame.intensityConfig, unitTo) ? CARTA.StatsType.Sum : profileConfig.statsType;
    };

    private genProfileLabel = (fileId: number | undefined, regionName: string | undefined, statsType: CARTA.StatsType, coordinate: string): {image: string | undefined; plot: string} => {
        return {
            image: AppStore.Instance.getFrameName(fileId ?? NaN),
            plot: `${regionName}, Statistic ${StatsTypeString(statsType)}, Coordinate ${POLARIZATION_LABELS.get(coordinate.slice(0, coordinate.length - 1))}`
        };
    };

    @computed private get profileConfigs(): ProfileConfig[] {
        const profileConfigs: ProfileConfig[] = [];
        if (this.selectedFrame && this.selectedRegionIds?.length > 0 && this.selectedStatsTypes?.length > 0 && this.selectedCoordinates?.length > 0) {
            if (this.activeProfileCategory === MultiProfileCategory.NONE || this.activeProfileCategory === MultiProfileCategory.IMAGE) {
                const region = this.widgetStore.effectiveRegion;
                const statsType = region?.isClosedRegion ? this.selectedStatsTypes[0] : CARTA.StatsType.Sum;
                const selectedCoordinate = this.selectedCoordinates[0];
                if (this.activeProfileCategory === MultiProfileCategory.IMAGE && this.selectedFrameFileId !== undefined) {
                    const appStore = AppStore.Instance;

                    this.selectedFileIds?.forEach(fileId => {
                        const frame = appStore.getFrame(fileId);
                        if (frame) {
                            if (profileConfigs.length < MAXIMUM_PROFILES && this.getHiddenReason(frame) === undefined) {
                                profileConfigs.push({
                                    fileId: fileId,
                                    regionId: this.effectiveRegionId,
                                    regionName: region?.nameString,
                                    statsType: statsType,
                                    coordinate: selectedCoordinate,
                                    colorKey: fileId,
                                    label: this.genProfileLabel(fileId, region?.nameString, statsType, selectedCoordinate)
                                });
                            }
                        }
                    });
                } else {
                    profileConfigs.push({
                        fileId: this.selectedFrameFileId,
                        regionId: this.effectiveRegionId,
                        regionName: region?.nameString,
                        statsType: statsType,
                        coordinate: selectedCoordinate,
                        colorKey: this.selectedFrameFileId,
                        label: this.genProfileLabel(this.selectedFrameFileId, region?.nameString, statsType, selectedCoordinate)
                    });
                }
            } else if (this.activeProfileCategory === MultiProfileCategory.REGION) {
                const selectedStatsType = this.selectedStatsTypes[0];
                const selectedCoordinate = this.selectedCoordinates[0];
                this.selectedRegionIds?.forEach(selectedRegionId => {
                    if (selectedRegionId !== RegionId.ACTIVE) {
                        const region = this.selectedFrame?.getRegion(selectedRegionId);
                        const statsType = region?.isClosedRegion ? selectedStatsType : CARTA.StatsType.Sum;
                        profileConfigs.push({
                            fileId: this.selectedFrameFileId,
                            regionId: selectedRegionId,
                            regionName: region?.nameString,
                            statsType: statsType,
                            coordinate: selectedCoordinate,
                            colorKey: selectedRegionId,
                            label: this.genProfileLabel(this.selectedFrameFileId, region?.nameString, statsType, selectedCoordinate)
                        });
                    }
                });
            } else if (this.activeProfileCategory === MultiProfileCategory.STATISTIC) {
                const selectedCoordinate = this.selectedCoordinates[0];
                const region = this.widgetStore.effectiveRegion;
                if (region?.isClosedRegion) {
                    this.selectedStatsTypes.forEach(statsType => {
                        profileConfigs.push({
                            fileId: this.selectedFrameFileId,
                            regionId: this.effectiveRegionId,
                            regionName: region?.nameString,
                            statsType: statsType,
                            coordinate: selectedCoordinate,
                            colorKey: statsType,
                            label: this.genProfileLabel(this.selectedFrameFileId, region?.nameString, statsType, selectedCoordinate)
                        });
                    });
                } else {
                    profileConfigs.push({
                        fileId: this.selectedFrameFileId,
                        regionId: this.effectiveRegionId,
                        regionName: region?.nameString,
                        statsType: CARTA.StatsType.Sum,
                        coordinate: selectedCoordinate,
                        colorKey: CARTA.StatsType.Sum,
                        label: this.genProfileLabel(this.selectedFrameFileId, region?.nameString, CARTA.StatsType.Sum, selectedCoordinate)
                    });
                }
            } else if (this.activeProfileCategory === MultiProfileCategory.STOKES) {
                const selectedStatsType = this.selectedStatsTypes[0];
                const region = this.widgetStore.effectiveRegion;
                const statsType = region?.isClosedRegion ? selectedStatsType : CARTA.StatsType.Sum;
                this.selectedCoordinates?.forEach(coordinate => {
                    profileConfigs.push({
                        fileId: this.selectedFrameFileId,
                        regionId: this.effectiveRegionId,
                        regionName: region?.nameString,
                        statsType: statsType,
                        coordinate: coordinate,
                        colorKey: coordinate,
                        label: this.genProfileLabel(this.selectedFrameFileId, region?.nameString, statsType, coordinate)
                    });
                });
            }
        }
        return profileConfigs;
    }

    @computed get profiles(): Profile[] {
        const profiles: Profile[] = [];
        this.profileConfigs?.forEach(profileConfig => {
            const appStore = AppStore.Instance;
            const frame = appStore.getFrame(profileConfig.fileId ?? NaN);
            const frameProfileStoreMap = appStore.spectralProfiles.get(profileConfig.fileId ?? NaN);
            const regionProfileStoreMap = frameProfileStoreMap?.get(profileConfig.regionId ?? NaN);
            if (frame) {
                const requiredStatsType = this.getRequiredStatsType(profileConfig, frame);
                const profileData = regionProfileStoreMap?.getProfile(profileConfig.coordinate, requiredStatsType);
                const pixelSizesArcsec = frame.pixelUnitSizeArcsec;
                const unitTo = this.getTargetIntensityUnit(frame);
                const polarization = profileConfig.coordinate === "z" ? undefined : Polarizations[profileConfig.coordinate.slice(0, -1)];
                const intensityConfig = polarization === undefined ? frame.intensityConfig : frame.getIntensityConfig(polarization);
                const isFluxDensityDerivedFromSum = requiredStatsType !== profileConfig.statsType;
                const fluxDensityValues = isFluxDensityDerivedFromSum && profileData?.values && pixelSizesArcsec && unitTo ? GetFluxDensityFromSum(profileData.values, intensityConfig, pixelSizesArcsec, unitTo) : undefined;
                const data = isFluxDensityDerivedFromSum && profileData ? {...profileData, statsType: CARTA.StatsType.FluxDensity, values: fluxDensityValues ?? null} : profileData;
                profiles.push({
                    fileId: profileConfig.fileId,
                    regionId: profileConfig.regionId,
                    statsType: profileConfig.statsType,
                    channelValues: frame.channelValues,
                    channelSecondaryValues: frame.channelSecondaryValues,
                    data,
                    colorKey: profileConfig.colorKey,
                    label: profileConfig.label,
                    exportName: getProfilesPlotName([this.getPlotNameProfile(profileConfig)]).plot,
                    intensityConfig,
                    intensityUnit: frame.intensityUnit,
                    isFluxDensityDerivedFromSum
                });
            }
        });
        return profiles;
    }

    @computed get profilesPlotName(): {image: string; plot: string} {
        return getProfilesPlotName(this.profileConfigs.map(this.getPlotNameProfile));
    }

    private getPlotNameProfile = (profileConfig: ProfileConfig) => {
        return {
            imageName: AppStore.Instance.getFrame(profileConfig.fileId ?? NaN)?.filename,
            regionName: profileConfig.regionName,
            statsType: profileConfig.statsType,
            coordinate: profileConfig.coordinate
        };
    };

    @computed get profileOrderedKeys(): LineKey[] | undefined {
        if (this.activeProfileCategory === MultiProfileCategory.NONE) {
            return [SpectralProfileWidgetStore.PRIMARY_LINE_KEY];
        } else if (this.activeProfileCategory === MultiProfileCategory.IMAGE && this.selectedFrameFileId !== undefined) {
            return this.selectedFileIds;
        } else if (this.activeProfileCategory === MultiProfileCategory.REGION) {
            return this.selectedRegionIds;
        } else if (this.activeProfileCategory === MultiProfileCategory.STATISTIC) {
            return this.selectedStatsTypes;
        } else if (this.activeProfileCategory === MultiProfileCategory.STOKES) {
            return this.selectedCoordinates;
        }
        return undefined;
    }

    @computed get profileOptions(): LineOption[] | undefined {
        if (this.activeProfileCategory === MultiProfileCategory.NONE) {
            return [{value: SpectralProfileWidgetStore.PRIMARY_LINE_KEY, label: SpectralProfileWidgetStore.PRIMARY_LINE_KEY}];
        } else if (this.activeProfileCategory === MultiProfileCategory.IMAGE) {
            return this.frameOptions;
        } else if (this.activeProfileCategory === MultiProfileCategory.REGION) {
            return this.regionOptions;
        } else if (this.activeProfileCategory === MultiProfileCategory.STATISTIC) {
            return this.statsTypeOptions;
        } else if (this.activeProfileCategory === MultiProfileCategory.STOKES) {
            return this.coordinateOptions;
        }
        return undefined;
    }

    /** Returns why the profiles of an image cannot be shown together with those of the selected image, or undefined when they can. */
    private getHiddenReason = (frame: FrameStore): string | undefined => {
        const shownUnit = this.widgetStore.displayIntensityUnit;
        if (frame.frameInfo.fileId === this.selectedFrameFileId || IsIntensityUnitShowable(frame.intensityConfig, shownUnit)) {
            return undefined;
        }
        if (!shownUnit) {
            return "the shown image has no unit";
        }
        return frame.headerUnit ? `${frame.headerUnit} cannot be shown in ${shownUnit}` : "the image has no unit";
    };

    /** The selected images whose profiles are hidden, with one sentence for each reason */
    @computed get hiddenImageMessages(): string[] {
        if (this.activeProfileCategory !== MultiProfileCategory.IMAGE) {
            return [];
        }
        const namesByReason = new Map<string, string[]>();
        this.selectedFileIds.forEach(fileId => {
            const frame = AppStore.Instance.getFrame(fileId);
            const reason = frame ? this.getHiddenReason(frame) : undefined;
            if (frame && reason !== undefined) {
                namesByReason.set(reason, [...(namesByReason.get(reason) ?? []), frame.filename]);
            }
        });
        return Array.from(namesByReason, ([reason, names]) => {
            const isPlural = names.length > 1;
            let sentence = `${isPlural ? "Their" : "Its"} unit ${reason}.`;
            if (reason === "the image has no unit") {
                sentence = isPlural ? "The images have no unit." : "The image has no unit.";
            } else if (reason === "the shown image has no unit") {
                sentence = "The shown image has no unit.";
            }
            return `Hidden: ${names.join(", ")}. ${sentence}`;
        });
    }

    @computed get frameOptions(): LineOption[] {
        let options: LineOption[] = [{value: ACTIVE_FILE_ID, label: "Active", disabled: this.activeProfileCategory === MultiProfileCategory.IMAGE}];

        const appStore = AppStore.Instance;
        const frameOptions = appStore.frameOptions;
        if (this.activeProfileCategory === MultiProfileCategory.IMAGE) {
            const matchedFrameIds = appStore.spatialAndSpectalMatchedFileIds;

            // Highlight matched active option
            if (matchedFrameIds?.length > 1 && appStore.activeFrameFileId && matchedFrameIds?.includes(appStore.activeFrameFileId)) {
                const activeOption = options.find(option => option.value === ACTIVE_FILE_ID);
                if (activeOption) {
                    activeOption.label = "Active (matched)";
                    activeOption.hightlight = true;
                }
            }

            frameOptions?.forEach(frameNameOption => {
                const isMatched = matchedFrameIds?.length > 1 && matchedFrameIds?.includes(frameNameOption.value as number);
                options.push({
                    value: frameNameOption.value,
                    label: `${frameNameOption.label}${isMatched ? " (matched)" : ""}`,
                    hightlight: isMatched,
                    active: frameNameOption.value === appStore.activeFrameFileId,
                    disabled: !frameNameOption.hasZAxis
                });
            });

            options.forEach(option => {
                const frame = appStore.getFrame(option.value as number);
                if (frame) {
                    const reason = this.getHiddenReason(frame);
                    if (reason !== undefined) {
                        option.label += ` (hidden: ${reason})`;
                    }
                }
            });
        } else {
            options = options.concat(
                frameOptions?.map(frameNameOption => {
                    return {
                        value: frameNameOption.value,
                        label: frameNameOption.label,
                        active: frameNameOption.value === appStore.activeFrameFileId,
                        disabled: !frameNameOption.hasZAxis
                    };
                })
            );
        }
        return options;
    }

    @computed get regionOptions(): LineOption[] {
        let options: LineOption[] = [{value: RegionId.ACTIVE, label: "Active", disabled: this.activeProfileCategory === MultiProfileCategory.REGION}];

        const frame = this.selectedFrame;
        if (frame?.regionSet?.regions) {
            const appStore = AppStore.Instance;
            const activeRegionId = appStore.focusedRegion?.regionId ?? RegionId.CURSOR;
            const filteredRegions = frame.regionSet.regions.filter(r => !r.isTemporary && (r.isClosedRegion || r.regionType === CARTA.RegionType.POINT));
            options = options.concat(
                filteredRegions?.map(r => {
                    return {
                        value: r.regionId,
                        label: r.nameString,
                        active: r.regionId === activeRegionId
                    };
                })
            );
        }
        return options;
    }

    @computed get statsTypeOptions(): LineOption[] {
        const isMeanOfComponentsShown = this.isPolarizationComputed || this.selectedStatsTypes.includes(CARTA.StatsType.MeanOfComponents);
        return SPECTRAL_STATISTICS_ORDER.filter(key => key !== CARTA.StatsType.MeanOfComponents || isMeanOfComponentsShown).map(key => {
            return {value: key, label: STATISTICS_NAME_MAP.get(key), disabled: !this.isStatisticEnabled(key)};
        });
    }

    /** Whether a selected polarization is calculated from Stokes parameters. Only then the mean of the components means something. */
    @computed private get isPolarizationComputed(): boolean {
        const frame = this.selectedFrame;
        return !!frame && this.selectedCoordinates.some(coordinate => stokesSelectionOf(frame, stokesOfCoordinate(frame, coordinate) ?? 0).computed !== undefined);
    }

    /** Preferences enables the extra statistics. */
    private isStatisticEnabled = (statsType: CARTA.StatsType): boolean => {
        return !EXTRA_STATISTICS_TYPES.includes(statsType) || AppStore.Instance.preferenceStore.statistics.includes(statsType);
    };

    @computed get coordinateOptions(): LineOption[] {
        const options = [{value: "z", label: "Current"}];
        if (this.selectedFrame?.hasStokes) {
            options.push(...this.selectedFrame.coordinateOptionsZ);
        }
        return options;
    }

    @computed get selectedFrame(): FrameStore | null | undefined {
        return this.widgetStore.effectiveFrame;
    }

    @computed get selectedFrameFileId(): number | undefined {
        return this.selectedFrame?.frameInfo.fileId;
    }

    @computed get selectedFrameWidgetFileId(): number {
        return this.widgetStore.fileId;
    }

    @computed get effectiveRegionId(): number | null {
        return this.widgetStore.effectiveRegionId;
    }

    @computed get isSelectingActiveFrame(): boolean {
        return this.widgetStore.isEffectiveFrameEqualToActiveFrame && this.selectedFrameWidgetFileId !== ACTIVE_FILE_ID;
    }

    @computed get isSelectingActiveRegion(): boolean {
        const appStore = AppStore.Instance;
        if (this.widgetStore.isEffectiveFrameEqualToActiveFrame && this.selectedRegionIds?.length === 1) {
            const selectedRegionId = this.selectedRegionIds[0];
            return selectedRegionId === (appStore.focusedRegion?.regionId ?? RegionId.CURSOR);
        }
        return false;
    }

    @computed get isStatsTypeSelectionAvailable(): boolean {
        if (this.selectedFrame) {
            if (this.activeProfileCategory === MultiProfileCategory.REGION) {
                return this.selectedRegionIds?.some(selectedRegionId => {
                    const selectedRegion = this.selectedFrame?.getRegion(selectedRegionId);
                    return selectedRegion?.isClosedRegion;
                });
            } else {
                const selectedRegion = this.widgetStore.effectiveRegion;
                return selectedRegion === undefined ? false : selectedRegion.isClosedRegion;
            }
        }
        return false;
    }

    @computed get isStatsTypeFluxDensityOnly(): boolean {
        return this.selectedStatsTypes?.length === 1 && this.selectedStatsTypes[0] === CARTA.StatsType.FluxDensity;
    }

    @computed get isStatsTypeSumSqOnly(): boolean {
        return this.selectedStatsTypes?.length === 1 && this.selectedStatsTypes[0] === CARTA.StatsType.SumSq;
    }

    @computed get isSameStatsTypeUnit(): boolean {
        // unit of FluxDensity: Jy, unit of SumSq: (Jy/Beam)^2, others: Jy/Beam
        if (this.selectedStatsTypes?.length <= 1) {
            return true;
        } else if (this.selectedStatsTypes?.includes(CARTA.StatsType.FluxDensity) || this.selectedStatsTypes?.includes(CARTA.StatsType.SumSq)) {
            return false;
        }
        return true;
    }

    @computed private get effectivePolarizations(): Polarizations[] {
        const polarizations: Polarizations[] = [];
        if (this.selectedCoordinates) {
            this.selectedCoordinates.forEach(coordinate => {
                polarizations.push(coordinate === "z" ? this.widgetStore.effectiveFrame?.requiredPolarization : Polarizations[coordinate.substring(0, coordinate.length - 1)]);
            });
        }
        return polarizations;
    }

    @computed get isCoordinatesPangleOnly(): boolean {
        return !this.effectivePolarizations?.some(polarization => Polarizations.Pangle !== polarization);
    }

    @computed get isCoordinatesPFtotalPFlinearOnly(): boolean {
        return !this.effectivePolarizations?.some(polarization => ![Polarizations.PFtotal, Polarizations.PFlinear].includes(polarization));
    }

    @computed get isCoordinatesIncludingNonIntensityUnit(): boolean {
        return this.effectivePolarizations.some(polarization => [Polarizations.PFtotal, Polarizations.PFlinear, Polarizations.Pangle].includes(polarization));
    }

    @computed get isSameCoordinatesUnit(): boolean {
        // unit of Fractional Polarization total/linear: %, unit of Polarization Angle: degree, others: Jy/Beam
        return this.isCoordinatesPFtotalPFlinearOnly || this.isCoordinatesPangleOnly || !this.isCoordinatesIncludingNonIntensityUnit;
    }

    @computed get isSingleProfileMode(): boolean {
        return this.activeProfileCategory === MultiProfileCategory.NONE;
    }

    @computed get isShowingProfilesOfMultiImages(): boolean {
        return this.activeProfileCategory === MultiProfileCategory.IMAGE && this.profiles?.length > 1;
    }

    @action private switchToSingleModeHandily = (profileCategory: MultiProfileCategory) => {
        if (profileCategory === MultiProfileCategory.REGION) {
            this.selectSingleRegionHandily();
        } else if (profileCategory === MultiProfileCategory.STATISTIC) {
            this.selectSingleStatHandily();
        } else if (profileCategory === MultiProfileCategory.STOKES) {
            this.selectSingleStokesHandily();
        }
    };

    // Keeps the only 1 selected, or keeps active region
    @action private selectSingleRegionHandily = () => {
        if (this.selectedRegionIds?.length === 1) {
            this.selectRegionSingleMode(this.selectedRegionIds[0]);
        } else if (this.selectedRegionIds?.length > 1) {
            this.selectRegionSingleMode(RegionId.ACTIVE);
        }
    };

    // Keeps the only 1 selected, or keeps default stats type
    @action private selectSingleStatHandily = () => {
        if (this.selectedStatsTypes?.length === 1) {
            this.selectStatSingleMode(this.selectedStatsTypes[0]);
        } else if (this.selectedStatsTypes?.length > 1) {
            this.selectStatSingleMode(CARTA.StatsType.Mean);
        }
    };

    // Keeps the only 1 selected, or keeps default stokes
    @action private selectSingleStokesHandily = () => {
        if (this.selectedCoordinates?.length === 1) {
            this.selectCoordinateSingleMode(this.selectedCoordinates[0]);
        } else if (this.selectedCoordinates?.length > 1) {
            this.selectCoordinateSingleMode(this.defaultCoordinate);
        }
    };

    @action setActiveProfileCategory = (profileCategory: MultiProfileCategory) => {
        if (profileCategory === this.activeProfileCategory) {
            return;
        }

        // Switch previously selected category to single selection mode from multi selection mode
        if (this.activeProfileCategory === MultiProfileCategory.REGION || this.activeProfileCategory === MultiProfileCategory.STATISTIC || this.activeProfileCategory === MultiProfileCategory.STOKES) {
            this.switchToSingleModeHandily(this.activeProfileCategory);
        }
        this.activeProfileCategory = profileCategory;

        // Set profile color
        const widgetStore = this.widgetStore;
        const primaryLineColor = widgetStore.primaryLineColor;
        widgetStore.clearProfileColors();

        if (profileCategory === MultiProfileCategory.NONE) {
            // Single profile mode
            widgetStore.setProfileColor(SpectralProfileWidgetStore.PRIMARY_LINE_KEY, primaryLineColor);
        } else if (profileCategory === MultiProfileCategory.IMAGE) {
            if (this.selectedFrame && this.selectedFrameFileId !== undefined) {
                // Reset selected frames
                this.selectedFileIds = [this.selectedFrameFileId];
                // Switch spectral system to Radio velocity for common use case
                this.selectedFrame.setSpectralCoordinateToRadioVelocity();
                widgetStore.setProfileColor(this.selectedFrameFileId, primaryLineColor);
            }
        } else if (profileCategory === MultiProfileCategory.REGION) {
            if (this.selectedRegionIds?.length > 0) {
                // Active region option will be disabled in multi selection mode, switch to specific region
                if (this.selectedRegionIds[0] === RegionId.ACTIVE && this.effectiveRegionId !== null) {
                    this.selectRegionSingleMode(this.effectiveRegionId);
                }
                widgetStore.setProfileColor(this.selectedRegionIds[0], primaryLineColor);
            }
        } else if (profileCategory === MultiProfileCategory.STATISTIC) {
            if (this.selectedStatsTypes?.length > 0) {
                widgetStore.setProfileColor(this.selectedStatsTypes[0], primaryLineColor);
            }
        } else if (profileCategory === MultiProfileCategory.STOKES) {
            if (this.selectedCoordinates?.length > 0) {
                widgetStore.setProfileColor(this.selectedCoordinates[0], primaryLineColor);
            }
        }
    };

    private assignColor = (selectedId: number | string) => {
        const widgetStore = this.widgetStore;
        const profileColors = [...widgetStore.lineColorMap.values()]; // existing profile colors
        const profileColor = widgetStore.getProfileColor(selectedId);

        if (!profileColor) {
            let color: string = AUTO_COLOR_OPTIONS[0];

            // find color that is not used by other profiles
            for (let i = 0; i < profileColors.length + 1; i++) {
                color = AUTO_COLOR_OPTIONS[i % AUTO_COLOR_OPTIONS.length];
                if (!profileColors.includes(color)) {
                    break;
                }
            }

            widgetStore.setProfileColor(selectedId, color);
        }
    };

    // When frame is changed,
    // Single profile mode(None)/Multi profile mode of Stat/Stokes:
    //      * region - switch to active to ensure getting correct region
    //      * stokes - handled in the autorun
    // Multi profile mode of Region:
    //      * region - active region is disabled, switch to specific region
    //      * stokes - handled in the autorun
    // Multi profile mode of Image(matched images):
    //      * region - switch to active of the selected frame, and regions are shared among matched images
    //      * stokes - handled in the autorun
    @action selectFrame = (fileId: number) => {
        const widgetStore = this.widgetStore;
        widgetStore.setFileId(fileId);
        const regionId = this.activeProfileCategory === MultiProfileCategory.REGION ? this.effectiveRegionId : RegionId.ACTIVE;
        if (regionId !== null) {
            widgetStore.setRegionId(fileId, regionId);
            this.selectedRegionIds = [regionId];
        }
    };

    @action selectFrameMultiMode = (fileId: number) => {
        const widgetStore = this.widgetStore;
        const matchedFileIds = AppStore.Instance.spatialAndSpectalMatchedFileIds;

        if (this.selectedFrameFileId !== undefined && (!matchedFileIds?.includes(fileId) || !matchedFileIds?.includes(this.selectedFrameFileId))) {
            this.selectedFileIds = [fileId];
            widgetStore.setFileId(fileId);
            widgetStore.clearProfileColors();
            this.assignColor(fileId);
            return;
        }

        if (this.selectedFileIds?.includes(fileId) && this.selectedFileIds?.length > 1) {
            // remove selection
            this.removeSelectedFileMultiMode(fileId);
        } else if (!this.selectedFileIds?.includes(fileId) && this.selectedFileIds?.length < MAXIMUM_PROFILES) {
            // add selection
            this.selectedFileIds = [...this.selectedFileIds, fileId].sort((a, b) => {
                return a - b;
            });
            this.assignColor(fileId);
        }
    };

    @action removeSelectedFileMultiMode = (fileId: number) => {
        if (this.selectedFileIds?.includes(fileId)) {
            this.selectedFileIds = this.selectedFileIds.filter(selectedFileId => selectedFileId !== fileId);
            this.widgetStore.removeProfileColor(fileId);
        }
    };

    @action selectRegionSingleMode = (regionId: number) => {
        const widgetStore = this.widgetStore;
        if (this.selectedFrameFileId !== undefined) {
            widgetStore.setFileId(this.selectedFrameFileId);
            widgetStore.setRegionId(this.selectedFrameFileId, regionId);
        }
        this.selectedRegionIds = [regionId];
    };

    @action selectStatSingleMode = (statsType: CARTA.StatsType) => {
        if (this.statsTypeOptions.some(option => option.value === statsType && !option.disabled)) {
            this.selectedStatsTypes = [statsType];
        }
    };

    @action selectCoordinateSingleMode = (coordinate: string) => {
        if (VALID_COORDINATES.includes(coordinate)) {
            this.selectedCoordinates = [coordinate];
        }
    };

    @action removeSelectedRegionMultiMode = (regionId: number) => {
        if (this.selectedRegionIds?.includes(regionId)) {
            this.selectedRegionIds = this.selectedRegionIds.filter(region => region !== regionId);
            this.widgetStore.removeProfileColor(regionId);
        }
    };

    @action selectRegionMultiMode = (regionId: number) => {
        if (this.selectedRegionIds?.includes(regionId) && this.selectedRegionIds?.length > 1) {
            // remove selection
            this.removeSelectedRegionMultiMode(regionId);
        } else if (!this.selectedRegionIds?.includes(regionId) && this.selectedRegionIds?.length < MAXIMUM_PROFILES) {
            // add selection
            this.selectedRegionIds = [...this.selectedRegionIds, regionId].sort((a, b) => {
                return a - b;
            });
            this.assignColor(regionId);
        }
    };

    @action selectStatMultiMode = (statsType: CARTA.StatsType) => {
        if (this.statsTypeOptions.some(option => option.value === statsType && !option.disabled)) {
            if (this.selectedStatsTypes?.includes(statsType) && this.selectedStatsTypes?.length > 1) {
                // remove selection
                this.selectedStatsTypes = this.selectedStatsTypes.filter(type => type !== statsType);
                this.widgetStore.removeProfileColor(statsType);
            } else if (!this.selectedStatsTypes?.includes(statsType) && this.selectedStatsTypes?.length < MAXIMUM_PROFILES) {
                // add selection
                this.selectedStatsTypes = [...this.selectedStatsTypes, statsType].sort((a, b) => SPECTRAL_STATISTICS_ORDER.indexOf(a) - SPECTRAL_STATISTICS_ORDER.indexOf(b));
                this.assignColor(statsType as number);
            }
        }
    };

    @action selectCoordinateMultiMode = (coordinate: string) => {
        if (VALID_COORDINATES.includes(coordinate)) {
            if (this.selectedCoordinates?.includes(coordinate) && this.selectedCoordinates.length > 1) {
                // remove selection
                this.selectedCoordinates = this.selectedCoordinates.filter(coord => coord !== coordinate);
                this.widgetStore.removeProfileColor(coordinate);
            } else if (!this.selectedCoordinates.includes(coordinate) && this.selectedCoordinates?.length < MAXIMUM_PROFILES) {
                // add selection
                this.selectedCoordinates = [...this.selectedCoordinates, coordinate].sort((a, b) => {
                    // always place z in the first element
                    if (a === "z") {
                        return -1;
                    } else if (b === "z") {
                        return 1;
                    }
                    return a.charCodeAt(0) - b.charCodeAt(0);
                });
                this.assignColor(coordinate);
            }
        }
    };

    /**
     * Shows the profiles that the workspace saved, when they are still valid. Sets the category
     * without the defaults that choosing a category sets. The rest of the selection replaces those
     * defaults.
     */
    @action applyWorkspaceSelection = (selection: {category?: MultiProfileCategory; fileIds?: number[]; regionIds?: number[]; statsTypes?: CARTA.StatsType[]; coordinates?: string[]}) => {
        if (selection.category !== undefined) {
            this.activeProfileCategory = selection.category;
        }
        if (selection.fileIds?.length) {
            this.selectedFileIds = selection.fileIds.slice(0, MAXIMUM_PROFILES);
        }
        if (selection.regionIds?.length) {
            this.selectedRegionIds = selection.regionIds.slice(0, MAXIMUM_PROFILES);
        }
        // An extra statistic comes back only when it is enabled in Preferences.
        const statsTypes = selection.statsTypes?.filter(statsType => SPECTRAL_STATISTICS_ORDER.includes(statsType) && this.isStatisticEnabled(statsType));
        if (statsTypes?.length) {
            this.selectedStatsTypes = statsTypes.slice(0, MAXIMUM_PROFILES);
        }
        const coordinates = selection.coordinates?.filter(coordinate => VALID_COORDINATES.includes(coordinate));
        if (coordinates?.length) {
            this.selectedCoordinates = coordinates.slice(0, MAXIMUM_PROFILES);
        }
    };

    @action private initSingleMode = () => {
        this.activeProfileCategory = MultiProfileCategory.NONE;
        this.selectedRegionIds = [RegionId.ACTIVE];
        this.selectedStatsTypes = [CARTA.StatsType.Mean];
        this.selectedCoordinates = [this.defaultCoordinate];
        const widgetStore = this.widgetStore;
        widgetStore.clearProfileColors();
        widgetStore.setProfileColor(SpectralProfileWidgetStore.PRIMARY_LINE_KEY, widgetStore.primaryLineColor);
    };

    constructor(widgetStore: SpectralProfileWidgetStore, coordinate: string) {
        makeObservable(this);

        this.widgetStore = widgetStore;
        this.defaultCoordinate = coordinate;
        this.initSingleMode();

        // Handle empty frame: reset
        this.disposers.push(
            autorun(() => {
                if (!this.selectedFrame) {
                    this.initSingleMode();
                }
            })
        );

        // When selected region was deleted: remove regionId in selectedRegionIds if it does not existed in region options
        this.disposers.push(
            autorun(() => {
                if (this.activeProfileCategory === MultiProfileCategory.REGION) {
                    this.selectedRegionIds?.forEach(selectedRegionId => {
                        if (!this.regionOptions?.find(regionOption => selectedRegionId === regionOption.value)) {
                            this.removeSelectedRegionMultiMode(selectedRegionId);
                        }
                    });

                    // Once selectedRegionIds becomes empty, add cursor region (active region is disabled in multi selection mode)
                    if (this.selectedRegionIds?.length === 0) {
                        this.selectRegionMultiMode(RegionId.CURSOR);
                    }
                } else {
                    if (this.selectedRegionIds?.length > 0 && !this.regionOptions?.find(regionOption => this.selectedRegionIds[0] === regionOption.value)) {
                        this.selectRegionSingleMode(RegionId.ACTIVE);
                    }
                }
            })
        );

        // When frame is changed(coordinateOptions changes), selected stokes stay unchanged if new frame also support them, otherwise to default('z')
        this.disposers.push(
            autorun(() => {
                if (this.selectedCoordinates?.some(coordinate => !this.coordinateOptions?.find(coordinateOption => coordinate === coordinateOption.value))) {
                    this.selectCoordinateSingleMode(this.defaultCoordinate);
                }
            })
        );

        // Selecting active frame in the single frame mode
        this.disposers.push(
            autorun(() => {
                if (this.activeProfileCategory !== MultiProfileCategory.IMAGE) {
                    this.selectFrame(ACTIVE_FILE_ID);
                }
            })
        );

        this.disposers.push(
            reaction(
                () => {
                    const matchedFileIds = AppStore.Instance.spatialAndSpectalMatchedFileIds;
                    return matchedFileIds;
                },
                matchedFileIds => {
                    if (this.activeProfileCategory === MultiProfileCategory.IMAGE) {
                        // remove the profile if it is unmatched
                        this.selectedFileIds.forEach(fileId => {
                            if (!matchedFileIds?.includes(fileId)) {
                                this.removeSelectedFileMultiMode(fileId);
                            }
                        });

                        // if no selected frame under the multi-frame mode, add the selected frame
                        if (this.selectedFileIds.length === 0 && this.selectedFrameFileId !== undefined) {
                            this.selectedFileIds = [this.selectedFrameFileId];
                        }
                    }
                }
            )
        );

        this.disposers.push(
            autorun(() => {
                this.reconcileStatisticSelections(AppStore.Instance.preferenceStore.statistics);
            })
        );
    }

    @action private reconcileStatisticSelections = (enabledStatistics: StatsDisplayType[]) => {
        const disabledSelections = this.selectedStatsTypes.filter(type => EXTRA_STATISTICS_TYPES.includes(type) && !enabledStatistics.includes(type));
        if (!disabledSelections.length) {
            return;
        }

        const remainingSelections = this.selectedStatsTypes.filter(type => !disabledSelections.includes(type));
        this.selectedStatsTypes = remainingSelections.length ? remainingSelections : [CARTA.StatsType.Mean];
        if (this.activeProfileCategory === MultiProfileCategory.STATISTIC) {
            disabledSelections.forEach(type => this.widgetStore.removeProfileColor(type));
        }
        if (this.activeProfileCategory === MultiProfileCategory.STATISTIC && !remainingSelections.length) {
            // Mean is the only profile again, so it takes the primary color as when entering the statistic mode.
            this.widgetStore.setProfileColor(CARTA.StatsType.Mean, this.widgetStore.primaryLineColor);
        }
    };

    public dispose = () => {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    };
}
