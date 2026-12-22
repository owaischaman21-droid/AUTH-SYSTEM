import{_ as s,c as e,d as a,o as i}from"./app-DjgIZA67.js";const l={};function t(d,n){return i(),e("div",null,n[0]||(n[0]=[a(`<h1 id="react-sdk" tabindex="-1"><a class="header-anchor" href="#react-sdk"><span>React SDK</span></a></h1><h2 id="安装" tabindex="-1"><a class="header-anchor" href="#安装"><span>安装</span></a></h2><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">npm install @melody-auth/react --save</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><h2 id="authprovider" tabindex="-1"><a class="header-anchor" href="#authprovider"><span>AuthProvider</span></a></h2><p>将你的应用包裹在 <strong>AuthProvider</strong> 组件内，为应用中的其他组件提供认证上下文。</p><table><thead><tr><th>参数</th><th>类型</th><th>描述</th><th>默认值</th><th>必填</th></tr></thead><tbody><tr><td>clientId</td><td>string</td><td>前端所连接的 app <strong>clientId</strong></td><td>N/A</td><td>是</td></tr><tr><td>redirectUri</td><td>string</td><td>认证成功后重定向的 URL</td><td>N/A</td><td>是</td></tr><tr><td>serverUri</td><td>string</td><td>托管认证服务器的 URL</td><td>N/A</td><td>是</td></tr><tr><td>scopes</td><td>string[]</td><td>需要申请的权限作用域</td><td>N/A</td><td>否</td></tr><tr><td>storage</td><td>&#39;sessionStorage&#39; | &#39;localStorage&#39;</td><td>用于存储认证令牌的存储类型</td><td>&#39;localStorage&#39;</td><td>否</td></tr><tr><td>onLoginSuccess</td><td>(attr: { locale?: string; state?: string }) =&gt; void</td><td>登录成功后执行的回调函数</td><td>N/A</td><td>否</td></tr></tbody></table><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { AuthProvider } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function RootLayout ({ children }: {</span>
<span class="line">  children: React.ReactNode;</span>
<span class="line">}) {</span>
<span class="line">  return (</span>
<span class="line">    &lt;html lang=&#39;en&#39;&gt;</span>
<span class="line">      &lt;AuthProvider</span>
<span class="line">        clientId={process.env.CLIENT_ID ?? &#39;&#39;}</span>
<span class="line">        redirectUri={process.env.REDIRECT_URI ?? &#39;&#39;}</span>
<span class="line">        serverUri={process.env.SERVER_URI ?? &#39;&#39;}</span>
<span class="line">      &gt;</span>
<span class="line">        &lt;body&gt;</span>
<span class="line">          {children}</span>
<span class="line">        &lt;/body&gt;</span>
<span class="line">      &lt;/AuthProvider&gt;</span>
<span class="line">    &lt;/html&gt;</span>
<span class="line">  )</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="isauthenticated" tabindex="-1"><a class="header-anchor" href="#isauthenticated"><span>isAuthenticated</span></a></h2><p>用于判断当前用户是否已通过认证。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isAuthenticating, isAuthenticated } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (isAuthenticating) return &lt;Spinner /&gt;</span>
<span class="line">  if (isAuthenticated) return &lt;Button&gt;登出&lt;/Button&gt;</span>
<span class="line">  if (!isAuthenticated) return &lt;Button&gt;登录&lt;/Button&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="loginredirect" tabindex="-1"><a class="header-anchor" href="#loginredirect"><span>loginRedirect</span></a></h2><p>通过浏览器重定向的方式开启新的认证流程。</p><table><thead><tr><th>参数</th><th>类型</th><th>描述</th><th>默认值</th><th>必填</th></tr></thead><tbody><tr><td>locale</td><td>string</td><td>指定认证流程使用的语言</td><td>N/A</td><td>否</td></tr><tr><td>state</td><td>string</td><td>若不使用自动生成的随机串，可自定义 state 参数</td><td>N/A</td><td>否</td></tr><tr><td>policy</td><td>string</td><td>指定要使用的策略</td><td>&#39;sign_in_or_sign_up&#39;</td><td>否</td></tr><tr><td>org</td><td>string</td><td>指定要使用的组织，值为组织的 slug</td><td>N/A</td><td>否</td></tr></tbody></table><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isAuthenticated, loginRedirect } = useAuth()</span>
<span class="line"></span>
<span class="line">  const handleLogin = () =&gt; {</span>
<span class="line">    loginRedirect({</span>
<span class="line">      locale: &#39;en&#39;,</span>
<span class="line">      state: JSON.stringify({ info: Math.random() })</span>
<span class="line">    })</span>
<span class="line">  }</span>
<span class="line"></span>
<span class="line">  if (!isAuthenticated) {</span>
<span class="line">    return &lt;Button onClick={handleLogin}&gt;登录&lt;/Button&gt;</span>
<span class="line">  }</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="loginpopup" tabindex="-1"><a class="header-anchor" href="#loginpopup"><span>loginPopup</span></a></h2><p>在弹窗中开启新的认证流程。</p><table><thead><tr><th>参数</th><th>类型</th><th>描述</th><th>默认值</th><th>必填</th></tr></thead><tbody><tr><td>locale</td><td>string</td><td>指定认证流程使用的语言</td><td>N/A</td><td>否</td></tr><tr><td>state</td><td>string</td><td>若不使用自动生成的随机串，可自定义 state 参数</td><td>N/A</td><td>否</td></tr><tr><td>org</td><td>string</td><td>指定要使用的组织，值为组织的 slug</td><td>N/A</td><td>否</td></tr></tbody></table><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isAuthenticated, loginPopup } = useAuth()</span>
<span class="line"></span>
<span class="line">  const handleLogin = () =&gt; {</span>
<span class="line">    loginPopup({</span>
<span class="line">      locale: &#39;en&#39;,</span>
<span class="line">      state: JSON.stringify({ info: Math.random() })</span>
<span class="line">    })</span>
<span class="line">  }</span>
<span class="line"></span>
<span class="line">  if (!isAuthenticated) {</span>
<span class="line">    return &lt;Button onClick={handleLogin}&gt;登录&lt;/Button&gt;</span>
<span class="line">  }</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="logoutredirect" tabindex="-1"><a class="header-anchor" href="#logoutredirect"><span>logoutRedirect</span></a></h2><p>触发退出登录流程。</p><table><thead><tr><th>参数</th><th>类型</th><th>描述</th><th>默认值</th><th>必填</th></tr></thead><tbody><tr><td>postLogoutRedirectUri</td><td>string</td><td>退出后跳转的 URL</td><td>N/A</td><td>否</td></tr></tbody></table><blockquote><p><strong>注意：</strong> <code>postLogoutRedirectUri</code> 必须与应用已注册的 redirect URI 之一匹配（在管理面板中配置）。如果不匹配，用户仍会退出登录，但浏览器将被重定向到应用的第一个已注册 redirect URI 作为安全回退。</p></blockquote><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isAuthenticated, logoutRedirect } = useAuth()</span>
<span class="line"></span>
<span class="line">  const handleLogout = () =&gt; {</span>
<span class="line">    logoutRedirect({ postLogoutRedirectUri: &#39;http://localhost:3000/&#39; })</span>
<span class="line">  }</span>
<span class="line"></span>
<span class="line">  if (isAuthenticated) {</span>
<span class="line">    return &lt;Button onClick={handleLogout}&gt;登出&lt;/Button&gt;</span>
<span class="line">  }</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="acquiretoken" tabindex="-1"><a class="header-anchor" href="#acquiretoken"><span>acquireToken</span></a></h2><p>获取用户的 <strong>accessToken</strong>，若已过期则自动刷新。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isAuthenticated, acquireToken } = useAuth()</span>
<span class="line"></span>
<span class="line">  const handleFetchUserInfo = () =&gt; {</span>
<span class="line">    const accessToken = await acquireToken()</span>
<span class="line">    // 使用 accessToken 获取受保护资源</span>
<span class="line">    await fetch(&#39;/...&#39;, {</span>
<span class="line">      headers: {</span>
<span class="line">        Authorization: \`Bearer \${accessToken}\`,</span>
<span class="line">      },</span>
<span class="line">    })</span>
<span class="line">  }</span>
<span class="line"></span>
<span class="line">  if (isAuthenticated) {</span>
<span class="line">    return &lt;Button onClick={handleFetchUserInfo}&gt;获取用户信息&lt;/Button&gt;</span>
<span class="line">  }</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="acquireuserinfo" tabindex="-1"><a class="header-anchor" href="#acquireuserinfo"><span>acquireUserInfo</span></a></h2><p>从认证服务器获取当前用户的公开信息。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isAuthenticated, acquireUserInfo } = useAuth()</span>
<span class="line"></span>
<span class="line">  const handleFetchUserInfo = () =&gt; {</span>
<span class="line">    const userInfo = await acquireUserInfo()</span>
<span class="line">  }</span>
<span class="line"></span>
<span class="line">  if (isAuthenticated) {</span>
<span class="line">    return &lt;Button onClick={handleFetchUserInfo}&gt;获取用户信息&lt;/Button&gt;</span>
<span class="line">  }</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="userinfo" tabindex="-1"><a class="header-anchor" href="#userinfo"><span>userInfo</span></a></h2><p>当前用户信息。在访问 <strong>userInfo</strong> 之前，请先调用 <strong>acquireUserInfo</strong>。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { userInfo } = useAuth()</span>
<span class="line"></span>
<span class="line">  &lt;div&gt;{JSON.stringify(userInfo)}&lt;/div&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="isauthenticating" tabindex="-1"><a class="header-anchor" href="#isauthenticating"><span>isAuthenticating</span></a></h2><p>指示 SDK 是否正在初始化并尝试获取用户认证状态。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isAuthenticating } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (isAuthenticating) return &lt;Spinner /&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="isloadingtoken" tabindex="-1"><a class="header-anchor" href="#isloadingtoken"><span>isLoadingToken</span></a></h2><p>指示 SDK 是否正在获取或刷新令牌。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isLoadingToken } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (isLoadingToken) return &lt;Spinner /&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="isloadinguserinfo" tabindex="-1"><a class="header-anchor" href="#isloadinguserinfo"><span>isLoadingUserInfo</span></a></h2><p>指示 SDK 是否正在获取用户信息。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { isLoadingUserInfo } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (isLoadingUserInfo) return &lt;Spinner /&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="authenticationerror" tabindex="-1"><a class="header-anchor" href="#authenticationerror"><span>authenticationError</span></a></h2><p>指示是否发生了与认证流程相关的错误。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { authenticationError } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (authenticationError) return &lt;Alert /&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="acquiretokenerror" tabindex="-1"><a class="header-anchor" href="#acquiretokenerror"><span>acquireTokenError</span></a></h2><p>指示是否发生了与 acquireToken 流程相关的错误。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { acquireTokenError } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (acquireTokenError) return &lt;Alert /&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="acquireuserinfoerror" tabindex="-1"><a class="header-anchor" href="#acquireuserinfoerror"><span>acquireUserInfoError</span></a></h2><p>指示是否发生了与 acquireUserInfo 流程相关的错误。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { acquireUserInfoError } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (acquireUserInfoError) return &lt;Alert /&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="idtoken" tabindex="-1"><a class="header-anchor" href="#idtoken"><span>idToken</span></a></h2><p>当前用户的 <strong>id_token</strong>。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { idToken } = useAuth()</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="account" tabindex="-1"><a class="header-anchor" href="#account"><span>account</span></a></h2><p>从 <strong>id_token</strong> 解码得到的账户信息。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { account } = useAuth()</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="loginerror" tabindex="-1"><a class="header-anchor" href="#loginerror"><span>loginError</span></a></h2><p>指示是否发生了与登录流程相关的错误。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { loginError } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (loginError) return &lt;Alert /&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="logouterror" tabindex="-1"><a class="header-anchor" href="#logouterror"><span>logoutError</span></a></h2><p>指示是否发生了与退出流程相关的错误。</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">import { useAuth } from &#39;@melody-auth/react&#39;</span>
<span class="line"></span>
<span class="line">export default function Home () {</span>
<span class="line">  const { logoutError } = useAuth()</span>
<span class="line"></span>
<span class="line">  if (logoutError) return &lt;Alert /&gt;</span>
<span class="line">}</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="示例应用" tabindex="-1"><a class="header-anchor" href="#示例应用"><span>示例应用</span></a></h2><p>使用 React SDK 的示例应用：<code>https://github.com/ValueMelody/melody-auth-examples/tree/main/vite-react-demo</code>。</p>`,64)]))}const c=s(l,[["render",t]]),p=JSON.parse('{"path":"/zh/react-sdk.html","title":"React SDK","lang":"zh-CN","frontmatter":{},"git":{"updatedTime":1797972485000,"contributors":[{"name":"Owais Chaman","username":"","email":"owaischaman21@gmail.com","commits":1}],"changelog":[{"hash":"e9b7739e0e3f410c9aa407f6e76dfe02dfcedb0c","time":1797972485000,"email":"owaischaman21@gmail.com","author":"Owais Chaman","message":"my project"}]},"filePathRelative":"zh/react-sdk.md"}');export{c as comp,p as data};
