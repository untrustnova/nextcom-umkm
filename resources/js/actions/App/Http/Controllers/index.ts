import HomeController from './HomeController'
import HeroSettingController from './HeroSettingController'
import Settings from './Settings'

const Controllers = {
    HomeController: Object.assign(HomeController, HomeController),
    HeroSettingController: Object.assign(HeroSettingController, HeroSettingController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers