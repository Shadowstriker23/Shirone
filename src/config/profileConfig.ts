import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "assets/images/Shinobu.webp", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Lex",
	bio: "上海高中生, 喜欢Linux运维, 书法. 欢迎来看我的碎碎念~",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/Shadowstriker23", // TODO: 替换
		},
		{
			name: "Bilibili",
			icon: "fa6-brands:bilibili",
			url: "https://space.bilibili.com/1092682392?spm_id_from=333.937.0.0", // TODO: 替换
		},
		{
			name: "Pixiv",
			icon: "fa6-brands:pixiv",
			url: "https://www.pixiv.net/users/97685518", // TODO: 替换
		},
	],
});
