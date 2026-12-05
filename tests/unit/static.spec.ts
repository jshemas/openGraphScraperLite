/* eslint-disable max-len */
import { expect } from 'chai';

import ogs from '../../index';

describe('static check meta tags', function () {
  it('check one off tags', function () {
    const metaHTML = `<html><head>
      <link rel="icon" type="image/png" href="https://bar.com/foo.png" />
      <meta charset="utf-8" />
      <meta property="og:description" name="og:description" content="the bar of foo" />
      <meta property="og:image" name="og:image" content="https://www.foo.com/bar.jpg" />
      <meta property="og:title" name="og:title" content="foobar" />
      <meta property="og:type" name="og:type" content="bar" />
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogDescription).to.be.eql('the bar of foo');
        expect(data.result.ogTitle).to.be.eql('foobar');
        expect(data.result.ogType).to.be.eql('bar');
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://www.foo.com/bar.jpg',
          type: 'jpg',
        }]);
        expect(data.result.favicon).to.be.eql('https://bar.com/foo.png');
        expect(data.result.charset).to.be.eql('utf-8');
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('basic metadata', function () {
    // https://ogp.me/
    const metaHTML = `<html><head>
      <title>The Rock (1996)</title>
      <meta property="og:title" content="The Rock" />
      <meta property="og:type" content="video.movie" />
      <meta property="og:url" content="https://www.imdb.com/title/tt0117500/" />
      <meta property="og:image" content="https://ia.media-imdb.com/images/rock.jpg" />
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogTitle).to.be.eql('The Rock');
        expect(data.result.ogType).to.be.eql('video.movie');
        expect(data.result.ogUrl).to.be.eql('https://www.imdb.com/title/tt0117500/');
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://ia.media-imdb.com/images/rock.jpg',
          type: 'jpg',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('optional metadata', function () {
    // https://ogp.me/
    const metaHTML = `<html><head>
      <meta property="og:audio" content="https://example.com/bond/theme.mp3" />
      <meta property="og:description" content="Sean Connery found fame and fortune as the suave, sophisticated British agent, James Bond." />
      <meta property="og:determiner" content="the" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:locale:alternate" content="fr_FR" />
      <meta property="og:locale:alternate" content="es_ES" />
      <meta property="og:site_name" content="IMDb" />
      <meta property="og:video" content="https://example.com/bond/trailer.swf" />
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogAudio).to.be.eql('https://example.com/bond/theme.mp3');
        expect(data.result.ogDescription).to.be.eql('Sean Connery found fame and fortune as the suave, sophisticated British agent, James Bond.');
        expect(data.result.ogDeterminer).to.be.eql('the');
        expect(data.result.ogLocale).to.be.eql('en_GB');
        expect(data.result.ogLocaleAlternate).to.be.eql(['fr_FR', 'es_ES']);
        expect(data.result.ogSiteName).to.be.eql('IMDb');
        expect(data.result.ogVideo).to.be.eql([ { url: 'https://example.com/bond/trailer.swf' } ]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('article', function () {
    const metaHTML = `<html><head>
      <meta property="article:author" content="foo">
      <meta property="article:expiration_time" content="2000-01-03">
      <meta property="article:modified_time" content="2000-01-02">
      <meta property="article:published_time" content="2000-01-01">
      <meta property="article:section" content="bar">
      <meta property="article:tag" content="foofoo">
      <meta property="article:tag" content="barbar">
      <meta property="og:type" content="article">
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.articleAuthor).to.be.eql('foo');
        expect(data.result.articleExpirationTime).to.be.eql('2000-01-03');
        expect(data.result.articleModifiedTime).to.be.eql('2000-01-02');
        expect(data.result.articlePublishedTime).to.be.eql('2000-01-01');
        expect(data.result.articleSection).to.be.eql('bar');
        expect(data.result.articleTag).to.be.eql(['foofoo', 'barbar']);
        expect(data.result.ogType).to.be.eql('article');
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('audio', function () {
    const metaHTML = `<html><head>
      <meta property="og:audio:secure_url" content="https://foo.com">
      <meta property="og:audio:type" content="audio/bar">
      <meta property="og:audio" content="http://foo.com">
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogAudio).to.be.eql('http://foo.com');
        expect(data.result.ogAudioSecureURL).to.be.eql('https://foo.com');
        expect(data.result.ogAudioType).to.be.eql('audio/bar');
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('audio - ogp example', function () {
    // https://ogp.me/
    const metaHTML = `<html><head>
      <meta property="og:audio" content="http://example.com/sound.mp3" />
      <meta property="og:audio:secure_url" content="https://secure.example.com/sound.mp3" />
      <meta property="og:audio:type" content="audio/mpeg" />
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogAudio).to.be.eql('http://example.com/sound.mp3');
        expect(data.result.ogAudioSecureURL).to.be.eql('https://secure.example.com/sound.mp3');
        expect(data.result.ogAudioType).to.be.eql('audio/mpeg');
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('audio - facebook example - song', function () {
    // https://developers.facebook.com/docs/opengraph/music/
    const metaHTML = `<html><head>
      <meta property="og:title" content="Under Pressure"/>
      <meta property="og:type" content="music.song"/>
      <meta property="og:url" content="http://open.spotify.com/track/2aSFLiDPreOVP6KHiWk4lF"/>
      <meta property="og:image" content="http://o.scdn.co/image/e4c7b06c20c17156e46bbe9a71eb0703281cf345"/>
      <meta property="og:site_name" content="Spotify"/>
      <meta property="fb:app_id" content="174829003346"/>
      <meta property="music:musician" content="http://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d">
      <meta property="music:musician" content="http://open.spotify.com/artist/0oSGxfWSnnOXhD2fKuz2Gy">
      <meta property="music:album" content="http://open.spotify.com/album/7rq68qYz66mNdPfidhIEFa">
      <meta property="music:album:track" content="2">
      <meta property="music:duration" content="236">
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogTitle).to.be.eql('Under Pressure');
        expect(data.result.ogType).to.be.eql('music.song');
        expect(data.result.ogUrl).to.be.eql('http://open.spotify.com/track/2aSFLiDPreOVP6KHiWk4lF');
        expect(data.result.ogImage).to.be.eql([{
          url: 'http://o.scdn.co/image/e4c7b06c20c17156e46bbe9a71eb0703281cf345',
        }]);
        expect(data.result.ogSiteName).to.be.eql('Spotify');
        expect(data.result.fbAppId).to.be.eql('174829003346');
        expect(data.result.musicMusician).to.be.eql([
          'http://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d',
          'http://open.spotify.com/artist/0oSGxfWSnnOXhD2fKuz2Gy'
        ]);
        expect(data.result.musicAlbum).to.be.eql('http://open.spotify.com/album/7rq68qYz66mNdPfidhIEFa');
        expect(data.result.musicAlbumTrack).to.be.eql('2');
        expect(data.result.musicDuration).to.be.eql('236');
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('audio - facebook example - album', function () {
    // https://developers.facebook.com/docs/opengraph/music/
    const metaHTML = `<html><head>
      <meta property="og:title" content="Greatest Hits II"/>
      <meta property="og:type" content="music.album"/>
      <meta property="og:url" content="http://open.spotify.com/album/7rq68qYz66mNdPfidhIEFa"/>
      <meta property="og:image" content="http://o.scdn.co/image/e4c7b06c20c17156e46bbe9a71eb0703281cf345"/>
      <meta property="og:site_name" content="Spotify"/>
      <meta property="fb:app_id" content="174829003346"/>
      <meta property="og:description" content="Greatest Hits II, an album by Queen on Spotify."/>
      <meta property="music:release_date" content="2011-04-19">     
      <meta property="music:musician" content="http://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d">
      <meta property="music:song" content="http://open.spotify.com/track/0pfHfdUNVwlXA0WDXznm2C">
      <meta property="music:song:disc" content="1">
      <meta property="music:song:track" content="1">     
      <meta property="music:song" content="http://open.spotify.com/track/2aSFLiDPreOVP6KHiWk4lF">
      <meta property="music:song:disc" content="1">
      <meta property="music:song:track" content="2">
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogTitle).to.be.eql('Greatest Hits II');
        expect(data.result.ogType).to.be.eql('music.album');
        expect(data.result.ogUrl).to.be.eql('http://open.spotify.com/album/7rq68qYz66mNdPfidhIEFa');
        expect(data.result.ogImage).to.be.eql([{
          url: 'http://o.scdn.co/image/e4c7b06c20c17156e46bbe9a71eb0703281cf345',
        }]);
        expect(data.result.ogSiteName).to.be.eql('Spotify');
        expect(data.result.fbAppId).to.be.eql('174829003346');
        expect(data.result.musicMusician).to.be.eql(['http://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d']);
        expect(data.result.musicSong).to.be.eql([
        {
          "disc": "1",
          "track": "1",
          "url": "http://open.spotify.com/track/0pfHfdUNVwlXA0WDXznm2C"
        },
        {
          "disc": "1",
          "track": "2",
          "url": "http://open.spotify.com/track/2aSFLiDPreOVP6KHiWk4lF"
        }
        ]);
        expect(data.result.musicReleaseDate).to.be.eql('2011-04-19');
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('audio - facebook example - playlists', function () {
    // https://developers.facebook.com/docs/opengraph/music/
    const metaHTML = `<html><head>
      <meta property="og:title" content="on repeat"/>
      <meta property="og:type" content="music.playlist"/>
      <meta property="og:url" content="http://open.spotify.com/user/austinhaugen/playlist/1a8444uyNXVOpwtFdgakhv"/>
      <meta property="og:image" content="http://o.scdn.co/300/756df3afcb3d14cb362448b68ed2f5506479f313"/>
      <meta property="og:site_name" content="Spotify"/>
      <meta property="fb:app_id" content="174829003346"/>
      <meta property="music:creator" content="http://open.spotify.com/user/austinhaugen"/>
      <link rel="opengraph" href={DESTINATION_URL}/>
      <meta property="og:type" content="metadata"/>
      <link rel="origin" href={SOURCE_URL}/>
      <meta property="music:song" content="http://open.spotify.com/track/3yM53DMMIioxVy7Pha1hD0">
      <meta property="music:song:track" content="1">     
      <meta property="music:song" content="http://open.spotify.com/track/4vVYPpGmuNowTTqof3k2wP">
      <meta property="music:song:track" content="2"> 
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogTitle).to.be.eql('on repeat');
        expect(data.result.ogType).to.be.eql('metadata');
        expect(data.result.ogUrl).to.be.eql('http://open.spotify.com/user/austinhaugen/playlist/1a8444uyNXVOpwtFdgakhv');
        expect(data.result.ogImage).to.be.eql([{
          url: 'http://o.scdn.co/300/756df3afcb3d14cb362448b68ed2f5506479f313',
        }]);
        expect(data.result.ogSiteName).to.be.eql('Spotify');
        expect(data.result.fbAppId).to.be.eql('174829003346');
        expect(data.result.musicCreator).to.be.eql('http://open.spotify.com/user/austinhaugen');
        expect(data.result.musicSong).to.be.eql([
        {
          "track": "1",
          "url": "http://open.spotify.com/track/3yM53DMMIioxVy7Pha1hD0"
        },
        {
          "track": "2",
          "url": "http://open.spotify.com/track/4vVYPpGmuNowTTqof3k2wP"
        }
        ]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('image', function () {
    const metaHTML = `<html><head>
      <meta property="og:image" content="http://foobar.png">
      <meta property="og:image:height" content="2">
      <meta property="og:image:type" content="image/png">
      <meta property="og:image:width" content="1">
      <meta property="og:image:alt" content="alt text">
      <meta property="og:image:secure_url" content="https://foobar.png">
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://foobar.png',
          width: '1',
          height: '2',
          type: 'image/png',
          alt: 'alt text',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('image - ogp example', function () {
    // https://ogp.me/
    const metaHTML = `<html><head>
      <meta property="og:image" content="http://example.com/ogp.jpg" />
      <meta property="og:image:secure_url" content="https://secure.example.com/ogp.jpg" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="400" />
      <meta property="og:image:height" content="300" />
      <meta property="og:image:alt" content="A shiny red apple with a bite taken out" />
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://secure.example.com/ogp.jpg',
          width: '400',
          height: '300',
          type: 'image/jpeg',
          alt: 'A shiny red apple with a bite taken out',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('image - real example', function () {
    const metaHTML = `<html><head>
      <meta content="https://foobar.com/7u-snap-image" property="og:image">
      <meta content="https://foobar.com/7u-snap-image" property="og:image:url">
      <meta content="1200" property="og:image:width">
      <meta content="630" property="og:image:height">
      <meta content="image/jpeg" property="og:image:type">
      <meta content="FILE - In this Oct. 8, 2014, file photo." property="og:image:alt">
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://foobar.com/7u-snap-image',
          width: '1200',
          height: '630',
          type: 'image/jpeg',
          alt: 'FILE - In this Oct. 8, 2014, file photo.',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('image - array', function () {
    const metaHTML = `<html><head>
      <meta property="og:image" content="https://example.com/rock.jpg" />
      <meta property="og:image:width" content="300" />
      <meta property="og:image:height" content="300" />
      <meta property="og:image" content="https://example.com/rock2.jpg" />
      <meta property="og:image" content="https://example.com/rock3.jpg" />
      <meta property="og:image:height" content="1000" />
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://example.com/rock3.jpg',
          type: 'jpg',
          height: '1000',
        },{
          url: 'https://example.com/rock.jpg',
          type: 'jpg',
          width: '300',
          height: '300',
        }, {
          url: 'https://example.com/rock2.jpg',
          type: 'jpg',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('twitter', function () {
    const metaHTML = `<html><head>
      <meta property="twitter:app:id:googleplay" name="twitter:app:id:googleplay" content="googlefoo" />
      <meta property="twitter:app:id:ipad" name="twitter:app:id:ipad" content="ipadfoo" />
      <meta property="twitter:app:id:iphone" name="twitter:app:id:iphone" content="iphonefoo" />
      <meta property="twitter:app:name:googleplay" name="twitter:app:name:googleplay" content="googlebar" />
      <meta property="twitter:app:name:ipad" name="twitter:app:name:ipad" content="ipadbar" />
      <meta property="twitter:app:name:iphone" name="twitter:app:name:iphone" content="iphonebar" />
      <meta property="twitter:card" name="twitter:card" content="foo" />
      <meta property="twitter:creator" name="twitter:creator" content="bar" />
      <meta property="twitter:description" name="twitter:description" content="the bar of foo" />
      <meta property="twitter:image" name="twitter:image" content="https://www.foo.com/bar.jpg" />
      <meta property="twitter:player:height" content="2">
      <meta property="twitter:player:width" content="1">
      <meta property="twitter:player" content="https://www.bar.com">
      <meta property="twitter:site" name="twitter:site" content="@foobar" />
      <meta property="twitter:title" name="twitter:title" content="the foo of bar" />
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.twitterAppIdGooglePlay).to.be.eql('googlefoo');
        expect(data.result.twitterAppIdiPad).to.be.eql('ipadfoo');
        expect(data.result.twitterAppIdiPhone).to.be.eql('iphonefoo');
        expect(data.result.twitterAppNameGooglePlay).to.be.eql('googlebar');
        expect(data.result.twitterAppNameiPad).to.be.eql('ipadbar');
        expect(data.result.twitterAppNameiPhone).to.be.eql('iphonebar');
        expect(data.result.twitterCard).to.be.eql('foo');
        expect(data.result.twitterCreator).to.be.eql('bar');
        expect(data.result.twitterDescription).to.be.eql('the bar of foo');
        expect(data.result.twitterSite).to.be.eql('@foobar');
        expect(data.result.twitterTitle).to.be.eql('the foo of bar');
        expect(data.result.twitterPlayer).to.be.eql([{
          url: 'https://www.bar.com',
          width: '1',
          height: '2',
        }]);
        expect(data.result.twitterImage).to.be.eql([{
          url: 'https://www.foo.com/bar.jpg',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('video', function () {
    const metaHTML = `<html><head>
      <meta property="og:video:height" content="2">
      <meta property="og:video:secure_url" content="https://www.foo.com">
      <meta property="og:video:type" content="text/bar">
      <meta property="og:video:url" content="http://www.foo.com">
      <meta property="og:video:width" content="1">
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogVideo).to.be.eql([{
          url: 'https://www.foo.com',
          width: '1',
          height: '2',
          type: 'text/bar',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('video - non-secure', function () {
    const metaHTML = `<html><head>
      <meta property="og:video:height" content="2">
      <meta property="og:video:type" content="text/bar">
      <meta property="og:video:url" content="http://www.foo.com">
      <meta property="og:video:width" content="1">
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogVideo).to.be.eql([{
          url: 'http://www.foo.com',
          width: '1',
          height: '2',
          type: 'text/bar',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('video - ogp example', function () {
    // https://ogp.me/
    const metaHTML = `<html><head>
      <meta property="og:video" content="http://example.com/movie.swf" />
      <meta property="og:video:secure_url" content="https://secure.example.com/movie.swf" />
      <meta property="og:video:type" content="application/x-shockwave-flash" />
      <meta property="og:video:width" content="400" />
      <meta property="og:video:height" content="300" />
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogVideo).to.be.eql([{
          url: 'https://secure.example.com/movie.swf',
          width: '400',
          height: '300',
          type: 'application/x-shockwave-flash',
        }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('jsonLD', function () {
    const metaHTML = `<html><head>
    <script type="application/ld+json">{"foo":"bar"}</script>
    <script type="application/ld+json"></script>
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.jsonLD).to.be.eql([{ foo: 'bar' }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('jsonLD - ignores non-object JSON values', function () {
    const metaHTML = `<html><head>
    <script type="application/ld+json">null</script>
    <script type="application/ld+json">"text"</script>
    <script type="application/ld+json">42</script>
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.jsonLD).to.be.eql([]);
      });
  });

  it('jsonLD - with new lines', function () {
    const metaHTML = `<html><head>
    <script type="application/ld+json">{"foo":"
    bar
    "}</script>
    <script type="application/ld+json"></script>
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.jsonLD).to.be.eql([{ foo: '    bar    ' }]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('jsonLD - empty with whitespace', function () {
    const metaHTML = `<html><head>
    <script type="application/ld+json">
    
    
    </script>
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.jsonLD).to.be.eql([]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('jsonLD - invalid JSON string that cannot be parsed does not throw error', function () {
    const metaHTML = `<html><head>
    <script type="application/ld+json">
    {
      "@context": "http://schema.org",
      "@type": "Organization",
      "name": "Blah ",
      "sameAs": [
        "https:\\\\/\\\\/twitter.com\\\\/blah?lang=en"
        "https:\\\\/\\\\/www.facebook.com\\\\/blah\\\\/"
        ""
        "https:\\\\/\\\\/www.instagram.com\\\\/blah\\\\/"
        ""
        ""
        "https:\\\\/\\\\/www.youtube.com\\\\/@blah"
        ""
      ],
      "url": "https:\\\\/\\\\/blah.com"
    }
    
    </script>
    </head></html>`;

    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.jsonLD).to.be.eql([]);
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('jsonLD - invalid JSON string that cannot be parsed throws error when options.jsonLDOptions.throwOnJSONParseError = true', function () {
    const metaHTML = `<html><head>
    <script type="application/ld+json">
    {
      "@context": "http://schema.org",
      "@type": "Organization",
      "name": "Blah ",
      "sameAs": [
        "https:\\\\/\\\\/twitter.com\\\\/blah?lang=en"
        "https:\\\\/\\\\/www.facebook.com\\\\/blah\\\\/"
        ""
        "https:\\\\/\\\\/www.instagram.com\\\\/blah\\\\/"
        ""
        ""
        "https:\\\\/\\\\/www.youtube.com\\\\/@blah"
        ""
      ],
      "url": "https:\\\\/\\\\/blah.com"
    }
    
    </script>
    </head></html>`;


    try {
      ogs({ html: metaHTML, jsonLDOptions: { throwOnJSONParseError: true } });
      expect.fail('Expected ogs to throw');
    } catch (data) {
      expect(data).to.have.nested.property('result.success', false);
    }
  });

  it('encoding - utf-8', function () {
    /* eslint-disable max-len */
    const metaHTML = `<html><head>
      <meta charset="utf-8">
      <meta property="og:title" content="ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£">
      <meta property="og:description" content="æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚">
      <meta property="og:image" content="https://web.archive.org/web/20170913045814im_/https://r.r10s.jp/com/img/home/top/ogp.png">
      <meta property="og:type" content="website">
      <meta property="og:site_name" content="æ¥½å¤©å¸‚å ´">
      <meta name="twitter:card" content="summary">
      <meta name="twitter:site" content="@RakutenJP">
      <meta name="twitter:title" content="ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£">
      <meta name="twitter:description" content="æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚">
      <meta name="twitter:image:src" content="https://r.r10s.jp/com/img/home/top/ogp.png">
    </head></html>`;
    /* eslint-enable max-len */


    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogTitle).to.be.eql('ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£');
        expect(data.result.ogDescription).to.be.eql('æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚');
        expect(data.result.ogType).to.be.eql('website');
        expect(data.result.ogSiteName).to.be.eql('æ¥½å¤©å¸‚å ´');
        expect(data.result.twitterCard).to.be.eql('summary');
        expect(data.result.twitterSite).to.be.eql('@RakutenJP');
        expect(data.result.twitterTitle).to.be.eql('ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£');
        expect(data.result.twitterDescription).to.be.eql('æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚');
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://web.archive.org/web/20170913045814im_/https://r.r10s.jp/com/img/home/top/ogp.png',
          type: 'png',
        }]);
        expect(data.result.twitterImage).to.be.eql([{
          url: 'https://r.r10s.jp/com/img/home/top/ogp.png',
        }]);
        expect(data.result.charset).to.be.eql('utf-8');
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('encoding - sjis', function () {
    /* eslint-disable max-len */
    const metaHTML = `<html><head>
      <meta charset="sjis">
      <meta property="og:title" content="ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£">
      <meta property="og:description" content="æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚">
      <meta property="og:image" content="https://web.archive.org/web/20170913045814im_/https://r.r10s.jp/com/img/home/top/ogp.png">
      <meta property="og:type" content="website">
      <meta property="og:site_name" content="æ¥½å¤©å¸‚å ´">
      <meta name="twitter:card" content="summary">
      <meta name="twitter:site" content="@RakutenJP">
      <meta name="twitter:title" content="ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£">
      <meta name="twitter:description" content="æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚">
      <meta name="twitter:image:src" content="https://r.r10s.jp/com/img/home/top/ogp.png">
    </head></html>`;
    /* eslint-enable max-len */


    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogTitle).to.be.eql('ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£');
        expect(data.result.ogDescription).to.be.eql('æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚');
        expect(data.result.ogType).to.be.eql('website');
        expect(data.result.ogSiteName).to.be.eql('æ¥½å¤©å¸‚å ´');
        expect(data.result.twitterCard).to.be.eql('summary');
        expect(data.result.twitterSite).to.be.eql('@RakutenJP');
        expect(data.result.twitterTitle).to.be.eql('ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£');
        expect(data.result.twitterDescription).to.be.eql('æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚');
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://web.archive.org/web/20170913045814im_/https://r.r10s.jp/com/img/home/top/ogp.png',
          type: 'png',
        }]);
        expect(data.result.twitterImage).to.be.eql([{
          url: 'https://r.r10s.jp/com/img/home/top/ogp.png',
        }]);
        expect(data.result.charset).to.be.eql('sjis');
        expect(data.html).to.be.eql(metaHTML);
      });
  });

  it('encoding - euc-jp', function () {
    /* eslint-disable max-len */
    const metaHTML = `<html><head>
      <meta charset="euc-jp">
      <meta property="og:title" content="ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£">
      <meta property="og:description" content="æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚">
      <meta property="og:image" content="https://web.archive.org/web/20170913045814im_/https://r.r10s.jp/com/img/home/top/ogp.png">
      <meta property="og:type" content="website">
      <meta property="og:site_name" content="æ¥½å¤©å¸‚å ´">
      <meta name="twitter:card" content="summary">
      <meta name="twitter:site" content="@RakutenJP">
      <meta name="twitter:title" content="ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£">
      <meta name="twitter:description" content="æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚">
      <meta name="twitter:image:src" content="https://r.r10s.jp/com/img/home/top/ogp.png">
    </head></html>`;
    /* eslint-enable max-len */


    return ogs({ html: metaHTML })
      .then(function (data) {
        expect(data.result.success).to.be.eql(true);
        expect(data.result.ogTitle).to.be.eql('ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£');
        expect(data.result.ogDescription).to.be.eql('æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚');
        expect(data.result.ogType).to.be.eql('website');
        expect(data.result.ogSiteName).to.be.eql('æ¥½å¤©å¸‚å ´');
        expect(data.result.twitterCard).to.be.eql('summary');
        expect(data.result.twitterSite).to.be.eql('@RakutenJP');
        expect(data.result.twitterTitle).to.be.eql('ã€æ¥½å¤©å¸‚å ´ã€‘Shopping is Entertainment! ï¼š ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆæœ€å¤§ç´šã®é€šä¿¡è²©å£²ã€é€šè²©ã‚ªãƒ³ãƒ©ã‚¤ãƒ³ã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ã‚³ãƒŸãƒ¥ãƒ‹ãƒ†ã‚£');
        expect(data.result.twitterDescription).to.be.eql('æ¥½å¤©å¸‚å ´ã¯ã‚¤ãƒ³ã‚¿ãƒ¼ãƒãƒƒãƒˆé€šè²©ãŒæ¥½ã—ã‚ã‚‹ç·åˆã‚·ãƒ§ãƒƒãƒ”ãƒ³ã‚°ãƒ¢ãƒ¼ãƒ«ã€‚æ¥½å¤©ã‚¹ãƒ¼ãƒ‘ãƒ¼ãƒã‚¤ãƒ³ãƒˆãŒã©ã‚“ã©ã‚“è²¯ã¾ã‚‹ï¼ä½¿ãˆã‚‹ï¼æ¯Žæ—¥ãŠå¾—ãªã‚¯ãƒ¼ãƒãƒ³ã‚‚ã€‚ã‚ã™æ¥½åˆ©ç”¨ã§ç¿Œæ—¥ã«ãŠå±Šã‘ã€‚é£Ÿå“ã‹ã‚‰å®¶é›»ã€ãƒ•ã‚¡ãƒƒã‚·ãƒ§ãƒ³ã€ãƒ™ãƒ“ãƒ¼ç”¨å“ã€ã‚³ã‚¹ãƒ¡ã¾ã§ã€å……å®Ÿã®å“æƒãˆã€‚');
        expect(data.result.ogImage).to.be.eql([{
          url: 'https://web.archive.org/web/20170913045814im_/https://r.r10s.jp/com/img/home/top/ogp.png',
          type: 'png',
        }]);
        expect(data.result.twitterImage).to.be.eql([{
          url: 'https://r.r10s.jp/com/img/home/top/ogp.png',
        }]);
        expect(data.result.charset).to.be.eql('euc-jp');
        expect(data.html).to.be.eql(metaHTML);
      });
  });
});
