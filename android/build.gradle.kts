plugins {
    id("com.android.library")
    `maven-publish`
}

android {
    namespace = "com.markiandelacruz.dafyn"
    compileSdk = 35
    defaultConfig { minSdk = 21 }
    publishing { singleVariant("release") }
}

publishing {
    publications {
        register<MavenPublication>("release") {
            groupId = "com.github.markerspoint"
            artifactId = "dafyn"
            version = "0.2.0"
            afterEvaluate { from(components["release"]) }
        }
    }
}
