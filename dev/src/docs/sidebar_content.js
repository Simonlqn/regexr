/*
RegExr: Learn, Build, & Test RegEx
Copyright (C) 2017  gskinner.com, inc.

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

let home = {};
export default home;

home.id = "home";
home.label = "菜单";
home.desc = "[来自 HTML]";
home.kids = [


	{
	label: "表达式设置",
	id: "share",
	el: "#share_main",
	list: false,
	kids: [
		{
		label: "保存到我的收藏",
		id: "share_favorites",
		el:"#share_favorites"
		},
		{
		label: "分享到社区",
		id: "share_community",
		el:"#share_community"
		}
	]
	},

	{
	label: "我的表达式",
	id:"favorites",
	desc: "上方列表会显示你创建或收藏的所有表达式。<p>要编辑你创建的表达式，点击它的链接或在列表中双击加载它，然后打开“保存 / 分享”进行编辑和保存。</p>",
	search: true,
	kids: []
	},

	{
	label: "速查表",
	id:"cheatsheet",
	el: "#cheatsheet"
	},

	{ // injected from Reference
	id:"reference"
	},

	{
	label: "社区表达式",
	id: "community",
	desc: "欢迎来到社区表达式，这是一个由像你一样的用户提交的可搜索表达式库。<p>选中表达式后，点击它的链接或在列表中双击可加载完整表达式；也可以点击右箭头图标只加载表达式或文本。</p><p>给表达式评分、并通过菜单中的 <b>搜索与分享</b> 提交你自己的表达式，一起让社区变得更好。</p>",
	search: true,
	kids: []
	},

	{
	label: "帮助",
	id: "help",
	desc: "RegExr 应用的使用帮助。正则表达式本身的帮助请查看<b>正则参考手册</b>。",
	kids: [

		{
		label:"关于",
		desc:"RegExr v<%= build_version %>（<%= build_date %>）。<p>由 <a href='http://twitter.com/gskinner/' target='_blank'>Grant Skinner</a> 与 <a href='http://gskinner.com/' target='_blank'>gskinner</a> 团队创建，使用了 <a href='http://createjs.com/' target='_blank'>CreateJS</a> 与 <a href='http://codemirror.net/' target='_blank'>CodeMirror</a> 库。</p><p>你可以在 <a href='http://github.com/gskinner/regexr/' target='_blank'>GitHub</a> 上反馈问题或提交 bug。</p>"
		},
		{
		label:"快速上手",
		desc:"RegExr 提供实时可视化结果、语法高亮、悬停提示以及撤销/重做（{{getCtrlKey()}}-Z / Y），让探索正则表达式变得轻松有趣。<p>浏览<b>正则参考手册</b>，试试各种符号的效果，再去<b>社区表达式</b>看看示例。</p><p>你也可以<b>保存</b>表达式以便日后查看或分享给他人。<b>登录</b>可以确保表达式不会丢失。</p><p>在<b>表达式设置</b>中可以修改表达式的信息、分享到<b>社区</b>、设为私密或删除。</p>",
		kids: [
			{
			label:"表达式面板",
			desc:"在这里输入要测试的正则表达式。输入时，<b>文本</b>与<b>工具</b>面板中的结果会同步更新。将鼠标悬停在表达式上可查看每个符号的说明。<p>右侧的按钮用于切换正则引擎或编辑表达式标志。</p>"
			},
			{
			label:"文本面板",
			desc:"在这里输入要用来测试表达式的文本。可以拖放文本文件来加载其内容。<p>输入时匹配项会高亮显示。将鼠标悬停在匹配项上可查看匹配及其捕获分组的信息。匹配数量与执行时间显示在标题栏中。</p><p>行首或行尾颜色较浅的标记表示匹配跨行延续。</p>"
			},
			{
			label:"测试面板",
			desc:"在这里可以创建一组测试，用来实时验证你的<b>表达式</b>。<p>测试可以检查表达式在测试文本中是匹配到内容、匹配全部内容，还是完全不匹配。</p><p>通过<b>文本</b>面板顶部的切换按钮打开该面板。保存时，文本和测试都会一起保存。</p>"
			},
			{
			label:"工具面板",
			desc:"点击<b>文本</b>面板下方的<b>工具</b>标题栏可以显示或隐藏<b>工具</b>面板。<p>工具提供了处理或探索结果的不同方式。</p>",
			kids: [
				{
				label:"替换",
				id: "replace",
				desc:"<b>替换</b>工具会用指定的字符串或模式替换匹配项。<p><b>文本</b>面板中的匹配项会被替换字符串替换，并随输入实时显示。</p><p>支持替换符号和转义字符，例如 <code>\\n</code>、<code>\\t</code> 和 <code>\\u0009</code>。</p><p>悬停在符号上可查看说明，更多信息请查看<b>正则参考手册</b>。</p>"
				},
				{
				label:"列表",
				id: "list",
				desc:"<b>列表</b>工具会列出所有匹配结果。<p>你可以指定一个简单的分隔符（例如 <code>,</code> 或 <code>\\n</code>），也可以用替换符号生成更复杂的报告。例如 <code>$1\\n</code> 会列出所有第 1 个分组的结果（在 JavaScript 引擎中）。</p><p>支持转义字符，例如 <code>\\n</code>、<code>\\t</code> 和 <code>\\u0009</code>。</p><p>悬停在符号上可查看说明。</p>"
				},
				{
				label:"详情",
				id: "details",
				desc:"<b>详情</b>工具会显示某个匹配及其捕获分组的完整文本。<p>在<b>文本</b>面板中点击高亮的匹配项，即可显示该匹配的详情。</p><p>将鼠标悬停在某个分组行上，可在<b>表达式</b>中高亮对应分组。</p>"
				},
				{
				label:"解释",
				id: "explain",
				desc:"<b>解释</b>工具会给出<b>表达式</b>的详细拆解。<p>把鼠标悬停在解释上，可在<b>表达式</b>面板中高亮相关符号，反之亦然。</p><p>点击解释中的条目，可在<b>正则参考手册</b>中查看更多信息。</p>"
				}
			]
			},
			{
			label:"菜单",
			desc:"<b>菜单</b>（即本面板）包含<b>帮助</b>、完整的<b>正则参考手册</b>、<b>速查表</b>以及<b>表达式设置</b>。<p>在<b>正则参考手册</b>中双击某个条目可将其插入<b>表达式</b>。点击示例旁的箭头可加载示例。</p><p>菜单中还包含可搜索的<b>社区表达式</b>，以及你在<b>我的表达式</b>中创建或收藏的表达式。</p>"
			}
		]
		},
		{
		label:"登录说明",
		id: "signin",
		desc:"在你登录之前，RegExr 会创建一个依赖浏览器 cookie 的临时账号。这意味着你无法在其他电脑上访问自己的表达式，而且一旦 cookie 被删除或过期，表达式可能会丢失。<p>登录后会创建永久账号，你在任何地方、任何时候都能访问自己的表达式。</p><p>你已有的表达式与收藏会自动归属到新账号。</p><p>除了登录 RegExr 账号，我们不会把你的信息用于任何其他用途。</p>"
		},
		{
		id: "engine",
		label:"正则引擎",
		desc:"虽然正则表达式的核心功能基本一致，但不同实现（如 Perl 与 Java）的功能或行为可能有所不同。<p>RegExr 目前支持在浏览器中执行的 JavaScript RegExp，以及通过 PHP 执行的 PCRE。</p><p>可以在“表达式”中的下拉菜单里切换引擎。</p>",
		kids: [
			{
			label:"JavaScript",
			desc:"使用浏览器的 JavaScript 引擎，在异步 worker 中通过 <code>RegExp.exec()</code> 执行正则。<p>注意，虽然各实现大体一致，但不同浏览器之间仍存在细微差别。以下是已知差异的简要列表：<ul><li>较旧的浏览器不支持 u 或 y 标志</li><li>对某些歧义转义（\\8 \\9）的处理不同</li><li>Chrome 对 \\x 与 \\u 转义的处理与其他浏览器略有不同</li><li>Chrome 支持后顾，但该特性尚未进入 JS 规范</li><li>Safari 会忽略八进制转义中的前导零（如 \\00020）</li></ul></p>"
			},
			{
			label:"PCRE（PHP）",
			desc:"使用 PHP {{getPHPVersion()}} 与 PCRE {{getPCREVersion()}} 在我们的服务器上执行你的表达式。"
			}
		]
		},
		{
		label:"查询字符串支持",
		desc:"除了内置的<b>保存</b>机制（会生成分享链接）之外，RegExr 还支持通过查询字符串预填表达式。<p>可识别的查询字符串参数如下：<ul><li><code>engine</code> - 使用的正则引擎（<code>js</code> 或 <code>pcre</code>）</li><li><code>expression</code> - 填充表达式区域。建议传入带标志的完整表达式（<code>/.*/ig</code>），而不只是模式（<code>.*</code>）</li><li><code>text</code> - 填充文本区域</li><li><code>tool</code> - 设置工具（replace、list、details 或 explain）</li><li><code>input</code> - 填充工具输入框</li></ul></p>示例：<a href='http://regexr.com/?expression=/./g&text=test'>regexr.com/?expression=/./g&text=test</a>"
		}
	]
	}
];
