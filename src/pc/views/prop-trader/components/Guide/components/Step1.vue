<template>
    <div class="step-con">
        <div class="card-container">
            <div class="step-card">
                <div class="step-content">
                    <img class="star-item" src="@/assets/images/newGuide/star.png" />
                    <div class="step-title">Option 1</div>
                    <div class="step-desc">Up to 95% Profit Refundable Fees</div>
                    <div class="type-title">Type:</div>
                    <div class="v-group">
                        <div class="group-item">
                            <div class="image-con">
                                <img class="image-icon" src="@/assets/images/newGuide/v.png" alt=""></img>
                                <div class="num-text">1</div>
                            </div>
                            <div class="text-con">Instant</div>
                        </div>
                        <div class="group-item">
                            <div class="image-con">
                                <img class="image-icon" src="@/assets/images/newGuide/v.png" alt=""></img>
                                <div class="num-text">2</div>
                            </div>
                            <div class="text-con">1-Step</div>
                        </div>
                        <div class="group-item">
                            <div class="image-con">
                                <img class="image-icon" src="@/assets/images/newGuide/v.png" alt=""></img>
                                <div class="num-text">3</div>
                            </div>
                            <div class="text-con">2-Step</div>
                        </div>
                        <div class="group-item">
                            <div class="image-con">
                                <img class="image-icon" src="@/assets/images/newGuide/v.png" alt=""></img>
                                <div class="num-text">4</div>
                            </div>
                            <div class="text-con">Climber</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="step-line">
                <div class="radius-line">
                    <div class="radius"></div>
                </div>
                <div class="btn-con">start challenge</div>
            </div>
        </div>
        <div class="card-container item-2">
            <div class="step-card">
                <div class="step-content">
                    <img class="star-item" src="@/assets/images/newGuide/star.png" />
                    <div class="step-title">Option 2</div>
                    <div class="step-ad">
                        <div class="ad-item">30 day</div>
                        <div class="ad-item">2-Step challenge</div>
                    </div>
                    <div class="step-ad-desc">
                        <div>302323 Challenger experienced</div>
                        <div>$703223 Success Rewards Issued</div>
                    </div>
                </div>
            </div>
            <div class="step-line">
                <div class="radius-line">
                    <div class="radius"></div>
                </div>
                <div class="btn-con">free challenge</div>
            </div>
        </div>
        <div class="card-footer">
            <div class="img-con">
            <img class="img-1" src="@/assets/images/newGuide/step_1_1.png" alt="">
            <img class="img-2" src="@/assets/images/newGuide/step_1_2.png" alt="">
            </div>
            <div class="btn-group">
                <div class="btn-item" @click="emit('skip')">Skip</div>
                <div class="btn-item primary" @click="emit('next')">Next (1/4)</div>
            </div>
        </div>
    </div>
</template>

<script setup>
const emit = defineEmits(['skip', 'next'])
</script>

<style lang="scss" scoped>
.step-con {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;
    font-size: 0.52vw;

    .step-card {
        border-radius: 0.8em;
        opacity: 1;
        // border-radius: 8px;
        background: linear-gradient(315.51deg,
                rgba(206, 222, 255, 0.21) 17.95%,
                rgba(76, 136, 255, 0.27) 79.99%);
        border: 1px solid;
        border-image-source: linear-gradient(130.96deg, #91b6ff 14.08%, #214386 43.5%, #91b6ff 68.98%);
        border-image-slice: 1;
        color: #ffffff;
        backdrop-filter: blur(26.799999237060547px) // &::before {
        //   content: '';
        //   position: absolute;
        //   top: 0;
        //   right: 0;
        //   left: 0;
        //   bottom: 0;
        //   z-index: -1;
        //   margin: -1px;
        //   border-radius: inherit; /*important*/
        //   background: linear-gradient(130.96deg, #91b6ff 14.08%, #214386 43.5%, #91b6ff 68.98%);
        // }
    }

    .card-container {
        position: absolute;
        top: 6.4em;
        left: 25.2em;

        .step-content {
            padding: 2.3em 3.8em 3em 3.2em;
            line-height: 1.5;
            position: relative;

            .star-item {
                position: absolute;
                right: 0.7em;
                top: -0.9em;
                width: 3.2em;
                height: 3.2em;
            }

            .step-title {
                font-family: Poppins;
                font-weight: 600;
                font-style: SemiBold;
                font-size: 2.2em;
                letter-spacing: 0%;
                text-transform: capitalize;
            }

            .step-desc {
                font-family: Poppins;
                font-weight: 400;
                font-style: Regular;
                font-size: 1.8em;
                letter-spacing: 0%;
                text-transform: capitalize;
                margin-bottom: 2.5em;
            }

            .type-title {
                font-family: Poppins;
                font-weight: 400;
                font-style: Regular;
                font-size: 1.6em;
                line-height: 100%;
                letter-spacing: 0%;
                text-transform: capitalize;
                color: #97a3ba;
                margin-bottom: 1.62em;
            }

            .v-group {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 3.748em;
                position: relative;

                &::before {
                    content: '';
                    width: 82.78%;
                    height: 0.38em;
                    position: absolute;
                    top: 16px;
                    left: 50%;
                    transform: translateX(-50%);
                    opacity: 0.5;
                    background: linear-gradient(90deg,
                            rgba(71, 129, 244, 0) -46.7%,
                            rgba(71, 129, 244, 0.65) 26.63%,
                            rgba(71, 129, 244, 0) 100%);
                }

                .group-item {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;

                    .image-con {
                        position: relative;
                        line-height: 0.9;

                        .image-icon {
                            width: 4.534em;
                        }

                        .num-text {
                            position: absolute;
                            right: -0.16em;
                            bottom: 0.112em;
                            width: 1.38em;
                            height: 1.38em;
                            opacity: 1;
                            border-radius: 0.35em;
                            border: 0.05em solid #004BE0;
                            background: linear-gradient(180deg, #B6CEFF 0%, #FFFFFF 100%);
                            font-size: 1.2em;
                            color: #3B76EC;
                            display: flex;
                            align-items: center;
                            justify-content: center;

                        }
                    }

                    .text-con {
                        text-align: center;
                        font-family: Poppins;
                        font-weight: 400;
                        font-style: Regular;
                        font-size: 1.8em;
                        line-height: 1.5;
                        letter-spacing: 0%;
                        margin-top: 0.2em;
                    }
                }
            }
        }

        .step-line {
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translate(-50%, 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            .radius-line{
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                &::before {
                    content: '';
                    display: block;
                    width: 0.2em;
                    height: 5.6em;
                    background: linear-gradient(45deg, #86AFFF 0%, rgba(134, 175, 255, 0) 100%);
                }


                .radius {
                    content: '';
                    display: block;
                    width: 2.2em;
                    height: 2.2em;
                    background: rgba(#3B76EC, 0.3);
                    border-radius: 50%;
                    margin-top: -0.8em;
                    position: relative;
                    margin-bottom: 0.6em;

                    &::after {
                        content: '';
                        display: block;
                        width: 1.2em;
                        height: 1.2em;
                        background: #8CB2FF;
                        border-radius: 50%;
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                    }
                }
            }

            .btn-con {
                width: 11.95em;
                height: 3.24em;
                opacity: 1;
                border-radius: 0.29em;
                padding: 0.476em;
                background: #3B76EC;
                font-family: Poppins;
                font-weight: 600;
                font-style: SemiBold;
                font-size: 2.1em;
                letter-spacing: 0%;
                text-transform: capitalize;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #fff;
            }
        }

        &.item-2{
            left: unset;
            top: 22.8em;
            right: 5.4em;
            .step-content {
                padding: 1.2em 1.8em;
                .step-ad{
                    font-family: Roboto;
                    font-weight: 900;
                    font-style: Italic;
                    font-size: 3.4em;
                    line-height: 1.176;
                    letter-spacing: 0%;
                    text-align: center;
                    vertical-align: middle;
                    text-transform: capitalize;
                    display: flex;
                    align-items: center;
                    gap: 1.676em;
                    margin: 0.88em 1.6em 0.794em;
                    .ad-item{
                        background-image: linear-gradient(90.25deg, #86AEFF 0.22%, #E8E4FF 44.02%, #FFFFFF 107.17%);
                        background-clip: text;
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                    }
                }
                .step-ad-desc{
                    font-family: Poppins;
                    font-weight: 400;
                    font-style: Regular;
                    font-size: 1.8em;
                    line-height: 1.5;
                    letter-spacing: 0%;
                    text-align: center;
                    margin-bottom: 0.83em;

                }
            }
            .step-line{
                bottom: -3.5em;
                left: unset;
                right: 0;
                transform: translateY(100%);
                align-items: flex-end;
                .radius-line{
                    margin-right: 2.8em;
                    &::before {
                        width: 0.2em;
                        height: 9.2em;
                    }

                }
                .btn-con{
                    font-size: 1.3em;
                    width: 11.69em;
                    height: 2.77em;
                    border-radius: 0.462em;
                }
            }
        }
    }
    .card-footer{
        position: absolute;
        bottom: 9.6em;
        left: 0;
        width: 100%;
        display: flex;
        justify-content: center;
        gap: 4.8em;
        .img-con{
            position: relative;
            .img-1{
                position: absolute;
                left: 21.675em;
                top: -0.5em;
                width: 16.1em;
            }
            .img-2{
                height: 31.8em;
            }
        }
        .btn-group{
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            margin-bottom: 3.9em;
            .btn-item{
                width: 14.5em;
                height: 2.65em;
                display: flex;
                justify-content: center;
                align-items: center;
                margin: 0.6em 0;
                opacity: 1;
                border-radius: 0.45em;
                border: 0.05em solid #fff;
                color: #fff;
                font-family: Poppins;
                font-weight: 400;
                font-style: Regular;
                font-size: 2em;
                line-height: 100%;
                letter-spacing: 0%;
                cursor: pointer;
                &.primary{
                    background: linear-gradient(90deg, #64AFFF 0%, #6F00FF 100%);
                    border-color: transparent;
                }
            }
        }
    }
}
</style>
