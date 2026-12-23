/**
 * LogoStage.jsx — トップページの「撃って崩せるロゴ」
 */
import React, { useEffect, useRef, useState } from 'react';
import { createLogoGame } from './logoGame';

export function LogoStage() {
    const canvasRef = useRef(null);
    const gameRef = useRef(null);
    const [score, setScore] = useState({ left: null, time: null });

    useEffect(() => {
        const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const game = createLogoGame(canvasRef.current, { animate, onChange: setScore });
        gameRef.current = game;
        return game.destroy;
    }, []);

    return (
        <div className="stage">
            <canvas
                ref={canvasRef}
                className="stage-canvas"
                tabIndex={0}
                role="img"
                aria-label="unchunks のロゴ。左右の矢印キーで自機を動かし、スペースキーで撃つとブロックが崩れます。"
            />
            <div className="stage-hud">
                <p className="when-mouse">マウスで動かして、クリックで撃つ</p>
                <p className="when-touch">ロゴの下をなぞると撃てます</p>
                <p aria-live={score.time === null ? 'off' : 'polite'}>
                    {score.time !== null ? (
                        <>
                            {score.time.toFixed(1)}秒で全部くずしました{' '}
                            <button type="button" className="text-button" onClick={() => gameRef.current.restore()}>
                                もとに戻す
                            </button>
                        </>
                    ) : (
                        score.left !== null && `のこり ${score.left}`
                    )}
                </p>
            </div>
        </div>
    );
}
